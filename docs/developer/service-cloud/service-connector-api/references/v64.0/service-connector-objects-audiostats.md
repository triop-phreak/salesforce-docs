---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3edc69b5b504f4fc766ed0e4a5d466b8e258907c3c9b10c0b1a2d15dd867093
title: AudioStatsElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-audiostats.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-audiostats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9396336a74142f5194d281df13230da4c2dc9fd77943fea23ff80c612b07a871
products:
  - Service Cloud
---

# AudioStatsElement

Represents audio stats element, which can include audio input channel stats and audio output channel stats.

## Constructor

`new AudioStatsElement(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-audiostatsgroup.md)

## Parameters

| Field                    | Type      | Description                             |
| ------------------------ | --------- | --------------------------------------- |
| param                    | object    | Parameters associated with this object. |
| param.inputChannelStats  | StatsInfo | The audio input channel stats info.     |
| param.outputChannelStats | StatsInfo | The audio output channel stats info.    |
