---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48fffc8325a7838517f002ae3de41d5d409eda626de6433f5e14cdb34432beb3
title: StatsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-statsinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-statsinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 328d9fa6544767ceabf81c58e68c5dd15f1e1ce06c705f2af5178ded8463899f
products:
  - Service Cloud
---

# StatsInfo

Representing stats for either an audio input channel or an audio output channel. This object is used to calculate the MOS (Mean Opinion Score).

## Constructor

`new StatsInfo(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-audiostats.md)

## Parameters

| Field                     | Type   | Description                                  |
| ------------------------- | ------ | -------------------------------------------- |
| param                     | object | Parameters associated with this object.      |
| param.packetsCount        | Number | The packet count.                            |
| param.packetsLost         | Number | The number of packets lost.                  |
| param.jitterBufferMillis  | Number | The jitter buffer time in milliseconds.      |
| param.roundTripTimeMillis | Number | The network round-trip time in milliseconds. |
