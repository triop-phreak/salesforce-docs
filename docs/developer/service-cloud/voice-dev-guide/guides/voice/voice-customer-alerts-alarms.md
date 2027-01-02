---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c015aa1702f38c86755dbf39edc34490eaa0d52421c57777f9690d2c942e29b8
title: Customer Alerts Alarms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-customer-alerts-alarms.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-alarms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2683660ec7c969c3dfd00351602aced6c9ba4c41d8533644de95953544da616c
products:
  - Service Cloud Voice
---

# Customer Alerts Alarms

Salesforce provides a set of alarms that you should fine-tune so that you can monitor the status of your contact center and get notified when important events are triggered. Some of these alarms are enabled by default, others must be enabled if you want them to operate in your environment.

These alarms fall into several different categories:

- **Concurrent Calls**: One alarm triggers when there are a high number of concurrent calls. This alert can indicate if you’re reaching Amazon’s concurrent call limit. Upon reaching the limit, you can either file an AWS support ticket to increase your quota, or you can adjust some other aspect of your implementation.
- **Errors**: Several alarms trigger when there are errors with the Lambda functions that are used by Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect.
- **Throttle**: Several alarms trigger when Lambda functions get throttled because of the large number of concurrent invocations.

You can fine-tune any of these alarms to suit your use case.

![CloudWatch alarms](https://developer.salesforce.com/media/voice-dev-guide/voice_cloudwatch_alarms.png)

You can monitor these alarms directly from within CloudWatch, using the provided [dashboards](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-dashboards.md), or by listening for the [RealtimeAlertEvent platform event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-event.md) in your Salesforce org. The alarms automatically trigger this platform event using a Lambda function ([RealtimeAlertLambda Lambda Function](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-realtimealert.md)).

The following alarms are automatically installed with the Customer Alerts template. Review the **Initial State** column to see which alarms are automatically turned on by default. To learn how to enable alarms, or how to fine-tune alarms, see [Using Amazon CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html) in the Amazon CloudWatch User Guide.

## General Alarms

| Alarm Type       | Alarm Name                              | Description                                                                                                                                                                                                                        | Initial State | Suggested Actions                                                                                                                      |
| ---------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Concurrent Calls | SCV Connect Concurrent Calls Percentage | Triggers when the number of concurrent active voice calls in the connect instance during the evaluation period is greater than the threshold.<br/>Criteria: ConcurrentCallsPercentage >= 0.8 for 10 data points within 10 minutes. | Enabled       | Contact Amazon to increase number of concurrent voice calls allowable for your implementation. Contact your Salesforce admin for help. |

## InvokeTelephonyIntegrationApiFunction Lambda Alarms

For more information about this Lambda function, see [InvokeTelephonyIntegrationApiFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invoketelephonyintegration.md).

| Alarm Type | Alarm Name                                                 | Description                                                                                                                                                                                                                                                         | Initial State | Suggested Actions                                                                                                                                                                                           |
| ---------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Errors     | SCV Lambda InvokeTelephonyIntegrationApiFunction Errors    | The number of invocations of this Lambda function that resulted in a function error. Function errors include exceptions thrown by your code and exceptions thrown by the Lambda runtime.<br/>Criteria: Errors >= 3 for 1 data point within 1 minute.                | Enabled       | Check [Salesforce Trust](https://trust.salesforce.com/) for maintenance or Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect service disruption. Contact the Salesforce support team. |
| Throttle   | SCV Lambda InvokeTelephonyIntegrationApiFunction Throttles | The number of invocation requests of this Lambda function that are throttled. Review concurrent executions quota for the region, or the reserved concurrency limit that you configured on the function.<br/>Criteria: Errors >= 5 for 1 data point within 1 minute. | Disabled      | Increase the concurrency limit for the Lambda function. Check for guidance with Amazon customer support.                                                                                                    |

## InvokeSalesforceRestApiFunction Lambda Alarms

For more information about this Lambda function, see [InvokeSalesforceRestApiFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-invokesalesforcerestapi.md).

| Alarm Type | Alarm Name                                           | Description                                                                                                                                                                                                                                                         | Initial State | Suggested Actions                                                                                                                                                                                           |
| ---------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Errors     | SCV Lambda InvokeSalesforceRestApiFunction Errors    | The number of invocations of this Lambda function that resulted in a function error. Function errors include exceptions thrown by your code and exceptions thrown by the Lambda runtime.<br/>Criteria: Errors >= 3 for 1 data point within 1 minute.                | Disabled      | Check [Salesforce Trust](https://trust.salesforce.com/) for maintenance or Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect service disruption. Contact the Salesforce support team. |
| Throttle   | SCV Lambda InvokeSalesforceRestApiFunction Throttles | The number of invocation requests of this Lambda function that are throttled. Review concurrent executions quota for the region, or the reserved concurrency limit that you configured on the function.<br/>Criteria: Errors >= 5 for 1 data point within 1 minute. | Disabled      | Increase the concurrency limit for the Lambda function. Check for guidance with Amazon customer support.                                                                                                    |

## HandleContactEvents Lambda Alarms

For more information about this Lambda function, see [HandleContactEvents](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-handlecontactevents.md).

| Alarm Type | Alarm Name                               | Description                                                                                                                                                                                                                                                         | Initial State | Suggested Actions                                                                                                                                                                                           |
| ---------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Errors     | SCV Lambda HandleContactEvents Errors    | The number of invocations of this Lambda function that resulted in a function error. Function errors include exceptions thrown by your code and exceptions thrown by the Lambda runtime.<br/>Criteria: Errors >= 3 for 1 data point within 1 minute.                | Enabled       | Check [Salesforce Trust](https://trust.salesforce.com/) for maintenance or Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect service disruption. Contact the Salesforce support team. |
| Throttle   | SCV Lambda HandleContactEvents Throttles | The number of invocation requests of this Lambda function that are throttled. Review concurrent executions quota for the region, or the reserved concurrency limit that you configured on the function.<br/>Criteria: Errors >= 5 for 1 data point within 1 minute. | Disabled      | Increase the concurrency limit for the Lambda function. Check for guidance with Amazon customer support.                                                                                                    |

## CTRDataSyncFunction Lambda Alarms

For more information about this Lambda function, see [CTRDataSyncFunction](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-ctrdatasyncfunction.md).

| Alarm Type | Alarm Name                               | Description                                                                                                                                                                                                                                                         | Initial State | Suggested Actions                                                                                                                                                                                           |
| ---------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Errors     | SCV Lambda CTRDataSyncFunction Errors    | The number of invocations of this Lambda function that resulted in a function error. Function errors include exceptions thrown by your code and exceptions thrown by the Lambda runtime.<br/>Criteria: Errors >= 3 for 1 data point within 1 minute.                | Enabled       | Check [Salesforce Trust](https://trust.salesforce.com/) for maintenance or Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect service disruption. Contact the Salesforce support team. |
| Throttle   | SCV Lambda CTRDataSyncFunction Throttles | The number of invocation requests of this Lambda function that are throttled. Review concurrent executions quota for the region, or the reserved concurrency limit that you configured on the function.<br/>Criteria: Errors >= 5 for 1 data point within 1 minute. | Disabled      | Customer should increase the concurrency limit for the Lambda function. Check for guidance with Amazon customer support.                                                                                    |

## kvsConsumerTrigger Lambda Alarms

For more information about this Lambda function, see [kvsConsumerTrigger](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvsconsumertrigger.md).

| Alarm Type | Alarm Name                              | Description                                                                                                                                                                                                                                                         | Initial State | Suggested Actions                                                                                                                                                                                           |
| ---------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Errors     | SCV Lambda kvsConsumerTrigger Errors    | The number of invocations of this Lambda function that resulted in a function error. Function errors include exceptions thrown by your code and exceptions thrown by the Lambda runtime.<br/>Criteria: Errors >= 3 for 1 data point within 1 minute.                | Disabled      | Check [Salesforce Trust](https://trust.salesforce.com/) for maintenance or Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect service disruption. Contact the Salesforce support team. |
| Throttle   | SCV Lambda kvsConsumerTrigger Throttles | The number of invocation requests of this Lambda function that are throttled. Review concurrent executions quota for the region, or the reserved concurrency limit that you configured on the function.<br/>Criteria: Errors >= 5 for 1 data point within 1 minute. | Disabled      | Increase the concurrency limit for the Lambda function. Check for guidance with Amazon customer support.                                                                                                    |

## kvsTranscriber Lambda Alarms

For more information about this Lambda function, see [kvsTranscriber](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-kvstranscriber.md).

| Alarm Type | Alarm Name                          | Description                                                                                                                                                                                                                                                         | Initial State | Suggested Actions                                                                                                                                                                                           |
| ---------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Errors     | SCV Lambda kvsTranscriber Errors    | The number of invocations of this Lambda function that resulted in a function error. Function errors include exceptions thrown by your code and exceptions thrown by the Lambda runtime.<br/>Criteria: Errors >= 3 for 1 data point within 1 minute.                | Disabled      | Check [Salesforce Trust](https://trust.salesforce.com/) for maintenance or Salesforce Voice with Amazon Connect and Salesforce Voice with Partner Telephony from Amazon Connect service disruption. Contact the Salesforce support team. |
| Throttle   | SCV Lambda kvsTranscriber Throttles | The number of invocation requests of this Lambda function that are throttled. Review concurrent executions quota for the region, or the reserved concurrency limit that you configured on the function.<br/>Criteria: Errors >= 5 for 1 data point within 1 minute. | Disabled      | Increase the concurrency limit for the Lambda function. Check for guidance with Amazon customer support.                                                                                                    |

**See Also**

- [_Amazon CloudWatch User Guide:_ Using Amazon CloudWatch alarms](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html)
- [Customer Alerts Dashboards](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-dashboards.md)
- [Customer Alerts Platform Event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-event.md)
