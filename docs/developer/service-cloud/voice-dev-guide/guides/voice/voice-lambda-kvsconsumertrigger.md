---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cf22194c88426896c5c6d61f28057171f197cdd22f70d21613158171b65484f
title: kvsConsumerTrigger Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-kvsconsumertrigger.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b7ef25d0bdb8bcb750c77ff6040618554228f74c244cb765822997e915927b0
products:
  - Service Cloud Voice
---

# kvsConsumerTrigger Lambda Function

This Lambda function is the initiation point for starting real-time transcription.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. No additional configuration is necessary. See a [sample version of the invokeTelephonyIntegrationApi Lambda function](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/invokeTelephonyIntegrationApi) in GitHub.

## Sample Contact Flows That Use This Function

Sample_SCV_Inbound_Flow_With_Transcription, Sample SCV Outbound Flow with Transcription Using Contact Lens, Sample SCV Outbound Flow with Transcription Using Amazon Transcribe. To download these flows, visit our [Sample Contact Flows](https://github.com/service-cloud-voice/examples-from-doc/tree/main/ContactFlows) folder in GitHub.

## Usage

The kvsConsumerTrigger Lambda is invoked from a contact flow to begin transcription. The function triggers the [kvsTranscriber](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvstranscriber.md) Lambda function with the necessary information to start real-time transcription. To learn how to use Amazon Transcribe’s custom vocabulary and vocabulary filtering, see [Improve Amazon Transcribe's Transcription Accuracy with Custom Vocabulary and Filters](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-vocabulary.md).
