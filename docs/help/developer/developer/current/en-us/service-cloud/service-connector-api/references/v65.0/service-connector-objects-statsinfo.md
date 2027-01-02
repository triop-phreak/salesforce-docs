---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dedf968384620bd75631997c147e4071443f171649a9253bee464df253dc42d
title: StatsInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-statsinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-statsinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09db6ce87fb2bb5e8b0bb39d5939887c205694a430d2f9ed156d49028a20cae5
products:
  - Service Cloud
---

# StatsInfo

Representing stats for either an audio input channel or an audio output channel. This object is used to calculate the MOS (Mean Opinion Score).

## Constructor

`new StatsInfo(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-audiostats.md)

## Parameters

| Field                     | Type   | Description                                  |
| ------------------------- | ------ | -------------------------------------------- |
| param                     | object | Parameters associated with this object.      |
| param.packetsCount        | Number | The packet count                             |
| param.packetsLost         | Number | The number of packets lost.                  |
| param.jitterBufferMillis  | Number | The jitter buffer time in milliseconds.      |
| param.roundTripTimeMillis | Number | The network round-trip time in milliseconds. |
