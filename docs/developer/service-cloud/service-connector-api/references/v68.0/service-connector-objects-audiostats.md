---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8212e014086d7f202ee2c1117d36b0f170287429aae1e68a5cbdc2bbd655bec
title: AudioStatsElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-audiostats.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-audiostats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7db04a28b7d3357eca3e8138715dc119b282a9b4f3ed8f046c63c3c02e9bbd9c
products:
  - Service Cloud
---

# AudioStatsElement

Represents audio stats element, which can include audio input channel stats and audio output channel stats.

## Constructor

`new AudioStatsElement(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-audiostatsgroup.md)

## Parameters

| Field                    | Type      | Description                             |
| ------------------------ | --------- | --------------------------------------- |
| param                    | object    | Parameters associated with this object. |
| param.inputChannelStats  | StatsInfo | The audio input channel stats info.     |
| param.outputChannelStats | StatsInfo | The audio output channel stats info.    |
