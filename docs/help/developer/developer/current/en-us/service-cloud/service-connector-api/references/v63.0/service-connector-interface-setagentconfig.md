---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ba62112e3966ea3b3e82150a94786d3ac208de1f6d5cefd99abb183e2a59c45
title: setAgentConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-setagentconfig.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-setagentconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99ef6bf0ef7fb040ff8f947c5f5915e54cc0139f1490542e7516e23c519e166b
products:
  - Service Cloud
---

# setAgentConfig

Set configuration information for the rep. Examples of when this method is called include when the Omni-Channel widget loads and when the user saves their Omni-Channel widget settings.

## Signature

`setAgentConfig(config) → Promise.<SetAgentConfigResult>`

**Returns:** [SetAgentConfigResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-setagentconfigresult.md) — Represents the result for the `setAgentConfig()` function.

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
