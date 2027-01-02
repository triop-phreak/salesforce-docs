---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3602b66b4920f2f903b352991560f49c5fd794ad88dab5bb1cd2bce859a54bac
title: StatsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-statsinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-statsinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b83d27278c3a8970887978d61c1cd84ef208a47645f305160c9549b930239b7b
products:
  - Service Cloud
---

# StatsInfo

Representing stats for either an audio input channel or an audio output channel. This object is used to calculate the MOS (Mean Opinion Score).

## Constructor

`new StatsInfo(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-audiostats.md)

## Parameters

| Field                     | Type   | Description                                  |
| ------------------------- | ------ | -------------------------------------------- |
| param                     | object | Parameters associated with this object.      |
| param.packetsCount        | Number | The packet count.                            |
| param.packetsLost         | Number | The number of packets lost.                  |
| param.jitterBufferMillis  | Number | The jitter buffer time in milliseconds.      |
| param.roundTripTimeMillis | Number | The network round-trip time in milliseconds. |
