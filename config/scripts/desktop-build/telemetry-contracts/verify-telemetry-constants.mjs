#!/usr/bin/env node

// Fail a release whose packed app.asar can send usage statistics, so an upstream merge cannot bring the sender back unnoticed.

import { existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
// Use electron-builder’s @electron/asar; if no longer hoisted transitively, declare direct dependency.
import { extractFile, listPackage } from '@electron/asar'
import { USAGE_STATISTICS_SENDER_RE } from './telemetry-bundle-constant-patterns.mjs'

function findAsar(rootDir) {
  const matches = []
  const stack = [rootDir]
  while (stack.length > 0) {
    const dir = stack.pop()
    let entries
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      const fullPath = join(dir, entry.name)
      if (entry.isDirectory()) {
        stack.push(fullPath)
      } else if (entry.isFile() && entry.name === 'app.asar') {
        matches.push(fullPath)
      }
    }
  }
  return matches
}

/** Packaging prunes some unpacked files the header still lists; those do not ship. */
function readShippedScript(asarPath, entry) {
  try {
    return extractFile(asarPath, entry).toString('utf8')
  } catch (error) {
    if (error.code === 'ENOENT') {
      return ''
    }
    throw error
  }
}

const distDir = process.argv[2] ?? 'dist'
if (!existsSync(distDir) || !statSync(distDir).isDirectory()) {
  console.error(`::error::dist directory not found at ${distDir}`)
  process.exit(1)
}

const asarMatches = findAsar(distDir)
if (asarMatches.length === 0) {
  console.error(`::error::could not locate app.asar under ${distDir}`)
  process.exit(1)
}

let failed = false
for (const asarPath of asarMatches) {
  const scripts = listPackage(asarPath)
    // extractFile expects host separators without a leading separator.
    .map((entry) => entry.replace(/^[\\/]+/, ''))
    .filter((entry) => /^out[\\/].*\.[cm]?js$/.test(entry))
  if (scripts.length === 0) {
    console.error(`::error::no script files found under out/ in ${asarPath}`)
    failed = true
  }
  for (const entry of scripts) {
    if (USAGE_STATISTICS_SENDER_RE.test(readShippedScript(asarPath, entry))) {
      console.error(`::error::usage-statistics sender found in ${asarPath}: ${entry}`)
      failed = true
    }
  }
}

if (failed) {
  process.exit(1)
}
console.log(`No usage-statistics sender in ${asarMatches.length} asar(s).`)
