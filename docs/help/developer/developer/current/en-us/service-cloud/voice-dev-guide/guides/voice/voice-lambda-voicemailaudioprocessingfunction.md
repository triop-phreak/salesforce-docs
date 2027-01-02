---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 956920df4c9865da00ba8874ffd143122453e4e98559383987e92356ad28c68e
title: VoiceMailAudioProcessingFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-voicemailaudioprocessingfunction.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailaudioprocessingfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11a18321c9194ffe470822e28013f33b4b298edda02da1c22c9c9ff5a53a89a9
products:
  - Service Cloud Voice
---

# VoiceMailAudioProcessingFunction Lambda Function

This Lambda function processes voicemail recordings.

## Configuration

Configure this function if you want to set up voicemail.

This function applies to the [Salesforce Voice with Partner Telephony from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_turn_on_parent.htm&type=5) telephony setup.

## Description

Use this function to process voicemail recordings. This function isn’t directly invoked from a contact flow. It’s triggered when Amazon Connect generates a Contact Record (previously called contact trace record or CTR) event.

This Lambda function performs the following steps:

1.  Gets the voicemail recordings from Amazon Kinesis.
2.  Processes the data. Converts the chunks of recordings into a WAV file, calculates the duration of the file, and tags the file with metadata.
3.  Puts the files into the voicemail_recordings folder in the contact center’s Amazon S3 bucket.

For an example, see [Set Up Voicemail](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md).

## See Also

- [Enable Voicemail Support](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-voicemail.md)
- [VoiceMailTranscribeFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailtranscribefunction.md)
- [VoiceMailPackagingFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-voicemailpackagingfunction.md)
