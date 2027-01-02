---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 101bb17036d66d99787fa6af2965b51d0f7826ffaf7cd0ee681880092aa8a54c
title: StatsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-statsinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-statsinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e550de3ac7edf088de1f56e8a9a42a6fcf1b634cbdc89a361d712581327a61c3
products:
  - Service Cloud
---

# StatsInfo

Representing stats for either an audio input channel or an audio output channel. This object is used to calculate the MOS (Mean Opinion Score).

## Constructor

`new StatsInfo(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-audiostats.md)

## Parameters

| Field                     | Type   | Description                                  |
| ------------------------- | ------ | -------------------------------------------- |
| param                     | object | Parameters associated with this object.      |
| param.packetsCount        | Number | The packet count                             |
| param.packetsLost         | Number | The number of packets lost.                  |
| param.jitterBufferMillis  | Number | The jitter buffer time in milliseconds.      |
| param.roundTripTimeMillis | Number | The network round-trip time in milliseconds. |
