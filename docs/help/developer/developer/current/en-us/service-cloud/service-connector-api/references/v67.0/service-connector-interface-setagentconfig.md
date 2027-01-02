---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6367bdc7c3cdccb25e9995e3a40e4ad17855a9421ff29264fb968b78a2c7e1bd
title: setAgentConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-setagentconfig.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-setagentconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4344e00a03d137bca4facbf3e9db851245e2b3099949f51227da7cff9e00ba4
products:
  - Service Cloud
---

# setAgentConfig

Set configuration information for the rep. Examples of when this method is called include when the Omni-Channel widget loads and when the user saves their Omni-Channel widget settings.

## Signature

`setAgentConfig(config) → Promise.<SetAgentConfigResult>`

**Returns:** [SetAgentConfigResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-setagentconfigresult.md) — Represents the result for the `setAgentConfig()` function.

## Parameters

Parameter values can be undefined or null.

| Field                | Type      | Description                                                                            |
| -------------------- | --------- | -------------------------------------------------------------------------------------- |
| config               | object    | Rep configuration info.                                                                |
| config.hasMute       | boolean   | Indicates whether mute is supported.                                                   |
| config.hasRecord     | boolean   | Indicates whether recording is supported.                                              |
| config.hasMerge      | boolean   | Indicates whether merge is supported.                                                  |
| config.hasSwap       | boolean   | Indicates whether swap is supported.                                                   |
| config.phones        | Array     | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| config.selectedPhone | string    | Selected phone type. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".             |
| config.supportsMos   | boolean   | Indicates whether Mean Opinion Score (MOS) is supported.                               |
| config.hidDeviceInfo | HidDevice | Information about the selected HID device (such as headset) for the user. Required: No |
