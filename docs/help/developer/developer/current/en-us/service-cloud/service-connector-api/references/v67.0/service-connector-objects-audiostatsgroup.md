---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9bf4050b8c464dcf932c2cd45b4f3f50b629b25c2c4f4d81d5cdeb62dd9890
title: AudioStats
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-audiostatsgroup.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-audiostatsgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0c4f3a4412a47aca64883ac5e112c85a0f4c7a7847974614d8211be79385628
products:
  - Service Cloud
---

# AudioStats

Represents audio stats, which contains an array of `AudioStatsElement` objects.

## Constructor

`new AudioStats(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field                       | Type    | Description                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                       | object  | Parameters associated with this object.                                                                                                                                                                                                                                                                                                                         |
| param.stats                 | Array   | An array of audio stats elements.                                                                                                                                                                                                                                                                                                                               |
| param.callId                | string  | The unique call ID.                                                                                                                                                                                                                                                                                                                                             |
| param.isAudioStatsCompleted | boolean | This value is `true` when the audio stats are completed. When `true`, Salesforce calculates the Mean Opinion Score (MOS) and updates the VoiceCall record based on the callId. For more information, see [Mean Opinion Score (MOS)](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_mos.htm). |
