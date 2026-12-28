/** No-op: only the removed daily WSL usage event read this. The signature stays for upstream call sites. */
export function noteDefaultWslCliUsed(_cli: 'gh' | 'glab'): void {}
