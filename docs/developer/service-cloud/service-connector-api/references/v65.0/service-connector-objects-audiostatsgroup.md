---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54ab66b25a983d6f3cb60fc3f84089dbc536d6fc199d49bf08d13ab23028f616
title: AudioStats
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-audiostatsgroup.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-audiostatsgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e9d978a9ca1277a48514fbfbe26691f4bebcaba92250c4b8f2afb0d448d28d4
products:
  - Service Cloud
---

# AudioStats

Represents audio stats, which contains an array of `AudioStatsElement` objects.

## Constructor

`new AudioStats(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field                       | Type                            | Description                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                       | object                          | Parameters associated with this object.                                                                                                                                                                                                                                                                                                                         |
| param.stats                 | Array.&lt;AudioStatsElement&gt; | An array of audio stats elements.                                                                                                                                                                                                                                                                                                                               |
| param.callId                | string                          | The unique call ID.                                                                                                                                                                                                                                                                                                                                             |
| param.isAudioStatsCompleted | boolean                         | This value is `true` when the audio stats are completed. When `true`, Salesforce calculates the Mean Opinion Score (MOS) and updates the VoiceCall record based on the callId. For more information, see [Mean Opinion Score (MOS)](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_mos.htm). |
