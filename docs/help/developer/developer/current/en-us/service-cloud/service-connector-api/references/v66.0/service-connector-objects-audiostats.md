---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b0f10b5ef1eed4d5554d62aa38bb5e4ef067dee35f7ae6b9494d8781f40d50b
title: AudioStatsElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-audiostats.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-audiostats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 288b06603262a8e8ff594703aec47a5a0056ddee634073293c7e4382c412667f
products:
  - Service Cloud
---

# AudioStatsElement

Represents audio stats element, which can include audio input channel stats and audio output channel stats.

## Constructor

`new AudioStatsElement(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-audiostatsgroup.md)

## Parameters

| Field                    | Type                                                | Description                             |
| ------------------------ | --------------------------------------------------- | --------------------------------------- |
| param                    | object                                              | Parameters associated with this object. |
| param.inputChannelStats  | [StatsInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-statsinfo.md) | The audio input channel stats info.     |
| param.outputChannelStats | [StatsInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-statsinfo.md) | The audio output channel stats info.    |
