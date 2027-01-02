---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c40da7c0335c4c55e187eefc54eab1462a15872f42835f5209086b398a0519
title: VoiceMailPackagingFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-voicemailpackagingfunction.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailpackagingfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 968fafd405b86f4e21bad512f24fac0ae5a6edc42a8c5b30ed723e2237f6538c
products:
  - Service Cloud Voice
---

# VoiceMailPackagingFunction Lambda Function

This Lambda function creates a VoiceCall record, attaches the voicemail recording and transcription files to the record, and routes it all to the Omni-Channel flow.

## Configuration

Configure this function if you want to set up voicemail.

This function applies to the [Salesforce Voice with Partner Telephony from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_turn_on_parent.htm&type=5) telephony setup.

## Description

This function creates a VoiceCall record, attaches the voicemail recording and transcription files to the record, and routes it all to the Omni-Channel flow. This function isn't directly invoked from a contact flow. It's triggered when a voicemail transcription file is added to the voicemail_transcriptions folder in the contact center’s Amazon S3 bucket.

This Lambda function performs the following steps:

1.  Gets the voicemail recording and transcription files from the contact center’s Amazon S3 bucket.
2.  Creates a VoiceCall record. Sets the `callOrigin` parameter to Voicemail, and sets other parameters, including `from`, `to`, and `duration`.
3.  Attaches the voicemail recording and the transcription files to the VoiceCall record.
4.  Routes the VoiceCall record to the Omni-Channel flow that was configured in the contact center.

For an example, see [Set Up Voicemail](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md).

## See Also

- [Enable Voicemail Support](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md)
- [VoiceMailAudioProcessingFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailaudioprocessingfunction.md)
- [VoiceMailTranscribeFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailtranscribefunction.md)
