---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81afe798abeaf9f272867e86ada9035a98497d7d0216e901010fba77a4ea74a2
title: setAgentConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-setagentconfig.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-setagentconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8633a6822f5a2476de257c15b5925c5eb07a9e6c20423fefa55e4df1ec2e3828
products:
  - Service Cloud
---

# setAgentConfig

Set configuration information for the rep. Examples of when this method is called include when the Omni-Channel widget loads and when the user saves their Omni-Channel widget settings.

## Signature

`setAgentConfig(config) → Promise.<SetAgentConfigResult>`

**Returns:** [SetAgentConfigResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-setagentconfigresult.md) — Represents the result for the `setAgentConfig()` function.

## Parameters

Parameter values can be undefined or null.

| Field                | Type           | Description                                                                            |
| -------------------- | -------------- | -------------------------------------------------------------------------------------- |
| config               | object         | Rep configuration info.                                                                |
| config.hasMute       | boolean        | Indicates whether mute is supported.                                                   |
| config.hasRecord     | boolean        | Indicates whether recording is supported.                                              |
| config.hasMerge      | boolean        | Indicates whether merge is supported.                                                  |
| config.hasSwap       | boolean        | Indicates whether swap is supported.                                                   |
| config.phones        | Array.<string> | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| config.selectedPhone | string         | Selected phone type. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".             |
| config.supportsMos   | boolean        | Indicates whether Mean Opinion Score (MOS) is supported.                               |
| config.hidDeviceInfo | HidDevice      | Optional. Information about the selected HID device (such as headset) for the user.    |
