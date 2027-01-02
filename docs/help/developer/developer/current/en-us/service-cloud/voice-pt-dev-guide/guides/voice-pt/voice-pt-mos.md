---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62b8e059b7077fa6a77ad226e7bf10def92e773d9d7f414f81c3d27780e31f48
title: Mean Opinion Score (MOS)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-mos.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-mos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b136421d6d12d5a0ea52b6fc06f9d87c6aeeac06cdb4c3d96add31ede930a623
products:
  - Service Cloud Voice
---

# Mean Opinion Score (MOS)

Support MOS using Salesforce Voice with Partner Telephony.

The Mean Opinion Score (MOS) is a commonly used metric to measure the overall voice call quality. The MOS is a rating from 1 to 5, with 1 being the lowest score, and 5 being the highest. This rating is standardized by the International Telecommunications Union ITU-T.

The standard ITU-T G.107 defines the algorithm we use to calculate the G.711 MOS score, based on network performance metrics (for example, latency, jitter and packet loss).

In order to support MOS as a Salesforce Voice partner:

1.  Specify rep configuration the field `config.supportsMos` using the `setAgentConfig` method.
2.  Publish the `UPDATE_AUDIO_STATS` event using the `publishEvent` method to report the audio stats during the call (between the call getting connected and ending). Stats are ignored before the call is connected and after you specify `isAudioStatsCompleted` as `true` in the `AudioStats` payload of the `publishEvent` method.

In order to get the MOS:

1.  The audio stats are collected during the call. The MOS is calculated when the connector specifies `isAudioStatsCompleted` as `true` in the last `UPDATE_AUDIO_STATS` `publishEvent` payload. The value is stored in the Mean Opinion Score in the VoiceCall record.
2.  The Salesforce admin must add the Mean Opinion Score in the VoiceCall layout to show the score in VoiceCall record UI.

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)
