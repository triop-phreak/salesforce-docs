---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdc256b06117863fc7f76a8f0ab2ab56ad57bb0cde1560da9adf9aa637a9807a
title: RealtimeAlertLambda Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-realtimealert.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-realtimealert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03dd09bb206f15472e8f99b7b24ae83bd26d0a16c1588c401106f8750217cf5c
products:
  - Service Cloud Voice
---

# RealtimeAlertLambda Lambda Function

This Lambda publishes the RealtimeAlertEvent platform event using the Salesforce REST API. This function is called by CloudWatch alarms in your Amazon Connect instance. You don’t need to call this function manually.

## Configuration

This function is available to Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect customers who are using an Amazon Connect instance that’s provided by Salesforce. This Lambda is installed with Service Cloud Voice contact center version 8.0 or later. See [Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5) for more details. No additional configuration is necessary. See a [sample version of the invokeTelephonyIntegrationApi Lambda function](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/invokeTelephonyIntegrationApi) in GitHub.

## Usage

You don’t need to call this function manually.

This Lambda function is called by [the provided Cloudwatch alarms](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-alarms.md) through a Simple Notification Service (SNS) topic when an event occurs. This function performs the following steps:

1.  Checks if the event is triggered by an SNS event.
2.  Populates the [RealtimeAlertEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_realtimealertevent.htm) platform event fields using the SNS event data.
3.  Publishes the event to Salesforce using the [InvokeSalesforceRestApiFunction Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invokesalesforcerestapi.md).

## See Also

- [Customer Alerts Alarms](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-alarms.md)
- [Customer Alerts Platform Event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-event.md)
