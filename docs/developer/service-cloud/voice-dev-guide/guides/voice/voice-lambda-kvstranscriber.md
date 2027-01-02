---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a8d265657ba574ad85f13fbf8948bc2ba4991953d81b4b18d7e2cde0fbc6b07
title: kvsTranscriber Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-kvstranscriber.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvstranscriber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a4e9476d0f1044bd5734f2de6c3e7e8cf5081bca9a555db5643940663adfe9a
products:
  - Service Cloud Voice
---

# kvsTranscriber Lambda Function

This Lambda function does the actual real-time transcription work. This function is not directly invoked from a contact flow. It is triggered by the kvsConsumerTrigger Lambda function. You do not need to call this function manually.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. No additional configuration is necessary. See a [sample version of the invokeTelephonyIntegrationApi Lambda function](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/invokeTelephonyIntegrationApi) in GitHub.

## Usage

The [kvsConsumerTrigger](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.md) Lambda function automatically calls this function. You do not need to call this function manually.

This Lambda function performs the following steps:

1.  Generates the JWT token that is required to authenticate into the Salesforce Telephony Integration API.
2.  Starts Amazon real-time transcription and hooks the audio stream (between rep and end user) to the transcription service.
3.  Parses the generated transcripts and invokes the CreateMessage API on the telephony Integration Service to stream the transcripts into Salesforce.
4.  Stops the transcription when the call ends.

To learn how to use Amazon Transcribe’s custom vocabulary and vocabulary filtering, see [Improve Amazon Transcribe's Transcription Accuracy with Custom Vocabulary and Filters](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-vocabulary.md).
