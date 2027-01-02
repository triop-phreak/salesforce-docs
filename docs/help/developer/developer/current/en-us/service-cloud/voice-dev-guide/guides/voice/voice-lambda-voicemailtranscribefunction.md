---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53e0748d00608f936c3c4c19d21059c238ccb9fcb95ae71576aeeda55801afb6
title: VoiceMailTranscribeFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-voicemailtranscribefunction.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailtranscribefunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a2d17839116a271ff2a2aed9e41e33586dd3a4ba0dfc06f87c85d771c8bbb2
products:
  - Service Cloud Voice
---

# VoiceMailTranscribeFunction Lambda Function

This Lambda function transcribes voicemail recordings.

## Configuration

Configure this function if you want to set up voicemail.

This function applies to the [Salesforce Voice with Partner Telephony from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_turn_on_parent.htm&type=5) telephony setup.

## Description

This function transcribes voicemail recordings. This function isn't directly invoked from a contact flow. It's triggered when a voicemail recording file is added to the voicemail_recordings folder in the contact center’s Amazon S3 bucket.

This Lambda function performs the following steps:

1.  Gets the voicemail recording files from the contact center’s Amazon S3 bucket.
2.  Transcribes the recordings.
3.  Puts the files into the voicemail_transcriptions folder in the contact center’s Amazon S3 bucket.

For an example, see [Set Up Voicemail](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md).

## See Also

- [Enable Voicemail Support](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md)
- [VoiceMailAudioProcessingFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailaudioprocessingfunction.md)
- [VoiceMailPackagingFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailpackagingfunction.md)
