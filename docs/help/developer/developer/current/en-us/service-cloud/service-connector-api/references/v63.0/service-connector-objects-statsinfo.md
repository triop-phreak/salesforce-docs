---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 824720fb4a4c9edc38de052a649783c3b5cf97105dfdc8c7d39983206663a035
title: StatsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-statsinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-statsinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51dd14b16c432e8a3345c985e9086f53c7ddae86e0f452cf10225838bfe5cc6b
products:
  - Service Cloud
---

# StatsInfo

Representing stats for either an audio input channel or an audio output channel. This object is used to calculate the MOS (Mean Opinion Score).

## Constructor

`new StatsInfo(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-audiostats.md)

## Parameters

| Field                     | Type   | Description                                  |
| ------------------------- | ------ | -------------------------------------------- |
| param                     | object | Parameters associated with this object.      |
| param.packetsCount        | Number | The packet count.                            |
| param.packetsLost         | Number | The number of packets lost.                  |
| param.jitterBufferMillis  | Number | The jitter buffer time in milliseconds.      |
| param.roundTripTimeMillis | Number | The network round-trip time in milliseconds. |
