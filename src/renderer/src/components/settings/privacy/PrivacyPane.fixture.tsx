import { defineFixture } from '../../../component-fixtures/component-fixture'
import { PickedSettingsHostProvider } from '../host-scope/setting-scope-label'
import { PrivacyPane } from './PrivacyPane'

export const thisComputer = defineFixture({
  width: 720,
  render: () => <PrivacyPane />
})

export const otherHost = defineFixture({
  width: 720,
  render: () => (
    <PickedSettingsHostProvider value="Ubuntu-24.04">
      <PrivacyPane />
    </PickedSettingsHostProvider>
  )
})

export const otherHostNarrow = defineFixture({
  width: 360,
  render: otherHost.render
})
