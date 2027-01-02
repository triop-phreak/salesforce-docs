---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7340568e06e5c637bd110c1b4601bc108bd51de4f444071f0fcfd62547b51902
title: MultiorgVoiceMailPackagingFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-voicemail-multi.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-voicemail-multi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c02145e3df369cb3040807382a2a17f560c7e5ddb7f8f6f557ed94592a1b404f
products:
  - Service Cloud Voice
---

# MultiorgVoiceMailPackagingFunction Lambda Function

This Lambda function creates a VoiceCall record, attaches the voicemail recording and transcription files to the record, and routes it to the Omni-Channel flow.

Applies to this telephony model.

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect through XML import)

## Configuration

This function is available if you have a Partner Amazon Contact Center with a multi-org set up created by running the multi-org [cloudformation stack](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/cloudformation). This Lambda is installed with the Service Cloud Voice contact center version 19.0 and later versions.. It is installed in your AWS account when you run the multi-org [cloudformation stack](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/cloudformation).

## Usage

This Lambda function is designed for use in a multi-org set up.

