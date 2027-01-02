---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d073c9b9d95334f44bf7c4227b380a3656ca49bf7e93d8ca0caad1d568d233
title: AudioStats
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-audiostatsgroup.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-audiostatsgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47a4ee96e75248d579edcc8ae7b242384777aeb70f2bf12ea59685300c11996d
products:
  - Service Cloud
---

# AudioStats

Represents audio stats, which contains an array of `AudioStatsElement` objects.

## Constructor

`new AudioStats(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field                       | Type                      | Description                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                       | object                    | Parameters associated with this object.                                                                                                                                                                                                                                                                     |
| param.stats                 | Array.<AudioStatsElement> | An array of audio stats elements.                                                                                                                                                                                                                                                                           |
| param.callId                | string                    | The unique call ID.                                                                                                                                                                                                                                                                                         |
| param.isAudioStatsCompleted | boolean                   | This value is `true` when the audio stats are completed. When `true`, Salesforce calculates the [Mean Opinion Score (MOS)](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_mos.htm) and updates the VoiceCall record based on the callId. |
