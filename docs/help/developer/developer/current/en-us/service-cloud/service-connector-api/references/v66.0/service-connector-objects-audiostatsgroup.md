---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6675adaaf18129d6c451357e79428901154cdfb976109800af07c61178e4763
title: AudioStats
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-audiostatsgroup.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-audiostatsgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ed8f3d05d0967c2e6f5b8091021aeba21a6bb0575a5c6399d3c9adaf8a197e9
products:
  - Service Cloud
---

# AudioStats

Represents audio stats, which contains an array of `AudioStatsElement` objects.

## Constructor

`new AudioStats(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

## Parameters

| Field                       | Type                            | Description                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                       | object                          | Parameters associated with this object.                                                                                                                                                                                                                                                                     |
| param.stats                 | Array.&lt;AudioStatsElement&gt; | An array of audio stats elements.                                                                                                                                                                                                                                                                           |
| param.callId                | string                          | The unique call ID.                                                                                                                                                                                                                                                                                         |
| param.isAudioStatsCompleted | boolean                         | This value is `true` when the audio stats are completed. When `true`, Salesforce calculates the [Mean Opinion Score (MOS)](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_mos.htm) and updates the VoiceCall record based on the callId. |
