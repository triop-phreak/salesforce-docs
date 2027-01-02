---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abdc49110b29fa75ab18a4f29d3c6d3768dfb71ca5b5e1d7964212def2cd81e8
title: setAgentConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-setagentconfig.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-setagentconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3cb597e72bc27b8ec98d49024eedd0589e3134b525e3ca2f7988b457ab45ee1c
products:
  - Service Cloud
---

# setAgentConfig

Set configuration information for the rep. Examples of when this method is called include when the Omni-Channel widget loads and when the user saves their Omni-Channel widget settings.

## Signature

`setAgentConfig(config) → Promise.<SetAgentConfigResult>`

**Returns:** [SetAgentConfigResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-setagentconfigresult.md) — Represents the result for the `setAgentConfig()` function.

## Parameters

Parameter values can be undefined or null.

| Field                | Type                | Description                                                                            |
| -------------------- | ------------------- | -------------------------------------------------------------------------------------- |
| config               | object              | Rep configuration info.                                                                |
| config.hasMute       | boolean             | Indicates whether mute is supported.                                                   |
| config.hasRecord     | boolean             | Indicates whether recording is supported.                                              |
| config.hasMerge      | boolean             | Indicates whether merge is supported.                                                  |
| config.hasSwap       | boolean             | Indicates whether swap is supported.                                                   |
| config.phones        | Array&lt;string&gt; | Optional. Supported phone types. Phone type value can be "SOFT_PHONE" or "DESK_PHONE". |
| config.selectedPhone | string              | Selected phone type. Phone type value can be "SOFT_PHONE" or "DESK_PHONE".             |
| config.supportsMos   | boolean             | Indicates whether Mean Opinion Score (MOS) is supported.                               |
| config.hidDeviceInfo | HidDevice           | Optional. Information about the selected HID device (such as headset) for the user.    |
