---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed58bb308e9d74b7e5af5f04a2d6037a2b9a95cfd556f190c524f17ab47dfc32
title: AudioStatsElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-audiostats.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-audiostats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aff2540f2d8059f1864b14c2698868b351553867c3bf8eb6ff6ceda940aaf378
products:
  - Service Cloud
---

# AudioStatsElement

Represents audio stats element, which can include audio input channel stats and audio output channel stats.

## Constructor

`new AudioStatsElement(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-audiostatsgroup.md)

## Parameters

| Field                    | Type      | Description                             |
| ------------------------ | --------- | --------------------------------------- |
| param                    | object    | Parameters associated with this object. |
| param.inputChannelStats  | StatsInfo | The audio input channel stats info.     |
| param.outputChannelStats | StatsInfo | The audio output channel stats info.    |
