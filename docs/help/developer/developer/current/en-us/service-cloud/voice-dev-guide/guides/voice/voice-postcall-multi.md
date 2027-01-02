---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a1054255b7db110874eb360ccbbec78aeb9a57e01c759dff31cbd99808da310
title: MultiorgPostCallAnalysisTriggerFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-postcall-multi.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-postcall-multi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee14ee2ecd4302dbe300c6a1007337ee267b63155bac920b9c98f74900d232c
products:
  - Service Cloud Voice
---

# MultiorgPostCallAnalysisTriggerFunction Lambda Function

This Lambda function automatically gets sentiment data from a contact center’s Amazon S3 bucket for post call analysis.

Applies to this telephony model.

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect through XML import)

## Configuration

This function is available if you have a Partner Amazon Contact Center with a multi-org set up created by running the multi-org [cloudformation stack](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/cloudformation). This Lambda is installed with the Service Cloud Voice contact center version 19.0 and later versions.

## Usage

This Lambda function is designed for use in a multi-org set up for post call analysis.
