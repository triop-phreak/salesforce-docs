---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c668be3b4d5dd73ac7caf15549951b17f78b8cebd264a958eb988944f56a362
title: MultiorgHandleContactEventsFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-contactevents-multi.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-contactevents-multi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40b7db9fe73de1405bb11396404b51c18a5d4d8696b7ee25050022e7d9526ce5
products:
  - Service Cloud Voice
---

# MultiorgHandleContactEventsFunction Lambda Function

This Lambda function handles the disconnect event for a missed or abandoned call, and ensures that the Pending Service Routing (PSR) record is cleared in Salesforce.

Applies to this telephony model.

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect through XML import)


## Configuration

This function is available if you have a Partner Amazon Contact Center with a multi-org set up created by running the multi-org [cloudformation stack](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/cloudformation). This Lambda is installed with the Service Cloud Voice contact center version 19.0 and later versions. It is installed in your AWS account when you run the multi-org [cloudformation stack](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/cloudformation).

## Usage

This Lambda function is required for the multi-org set up to read the SecretName from a cache using the contactID. You don’t have to invoke this Lambda function manually. After a call disconnects, the Amazon EventBridge automatically invokes this Lambda function.

