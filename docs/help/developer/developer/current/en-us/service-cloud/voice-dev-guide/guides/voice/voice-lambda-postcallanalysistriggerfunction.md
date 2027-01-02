---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3618acf56f6602c946d102384ecbd728e8dca13ed83c76f064365219a51d3806
title: PostCallAnalysisTriggerFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-postcallanalysistriggerfunction.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-postcallanalysistriggerfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35c0657c78bda60ec256323ef8673c29b7e6ffcef4ef20457280ef9cd0da42f1
products:
  - Service Cloud Voice
---

# PostCallAnalysisTriggerFunction Lambda Function

This Lambda function automatically gets sentiment data from a contact center’s Amazon S3 bucket for post-call analysis.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. This Lambda is installed with Service Cloud Voice contact center version 11.0 or later. See [Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5) for more details. No additional configuration is necessary. See a [sample version of the invokeTelephonyIntegrationApi Lambda function](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/invokeTelephonyIntegrationApi) in GitHub.

## Usage

You don’t need to call this function manually.

When set up, an Amazon EventBridge rule automatically triggers these actions.

1.  The PostCallAnalysis Lambda function reads the post-call intelligence files from the contact center Amazon S3 bucket.
2.  The PostCallAnalysis Lambda function parses the signal data in the files and reshapes it for the Salesforce Telephony Integration API to consume.
3.  The Telephony Integration API saves the signals in the Salesforce database, ready to use for post-call sentiment analysis.

## See Also

- [Store a Post-Call Conversation Event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-post-call-conversation-event.md)
