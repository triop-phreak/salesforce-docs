---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ffd0734d8ab8d934f161d9e3a22f69d5bd5862af7a124925bf7ebddc9afe82f
title: AudioStatsElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-audiostats.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-audiostats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a857415f2a40adc7d9a51178fbe2571c33375a6e6d62af79d19d70d39e8c31f
products:
  - Service Cloud
---

# AudioStatsElement

Represents audio stats element, which can include audio input channel stats and audio output channel stats.

## Constructor

`new AudioStatsElement(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-audiostatsgroup.md)

## Parameters

| Field                    | Type      | Description                             |
| ------------------------ | --------- | --------------------------------------- |
| param                    | object    | Parameters associated with this object. |
| param.inputChannelStats  | StatsInfo | The audio input channel stats info.     |
| param.outputChannelStats | StatsInfo | The audio output channel stats info.    |
