---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac40093377961066d4a3563ed6d6772716a406a4e32a9630a2bccf1f0121922e
title: Customer Alerts Dashboards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-customer-alerts-dashboards.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-dashboards.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3151689c986e8b58f35b9d601885e61900a1a2adf6fce0533df4d25716c70a30
products:
  - Service Cloud Voice
---

# Customer Alerts Dashboards

Salesforce provides two CloudWatch custom dashboards to monitor potential issues with your contact center.

You can fine-tune these dashboards as necessary for your Voice implementation. To learn how to customize dashboards, see [Using Amazon CloudWatch dashboards](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html) in the Amazon CloudWatch User Guide.

## Salesforce Voice Connect Dashboard

The customer alerts dashboards apply to these telephony models:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

The Salesforce Voice Connect Dashboard shows general activity associated with your Amazon Connect implementation.

![CloudWatch connect dashboard](https://developer.salesforce.com/media/voice-dev-guide/voice_cloudwatch_dashboard_connect.png)

To learn what each of the metrics means, see [Monitoring your instance using CloudWatch](https://docs.aws.amazon.com/connect/latest/adminguide/monitoring-cloudwatch.html) in the Amazon Connection Administrative Guide.

## Salesforce Voice Lambda Dashboard

The Salesforce Voice Lambda Dashboard shows issues associated with the Lambda functions in your Amazon Connect instance.

![CloudWatch Lambda dashboard](https://developer.salesforce.com/media/voice-dev-guide/voice_cloudwatch_dashboard_lambda.png)

This dashboard tracks invocations, concurrent executions, and errors associated with each Lambda function.

**See Also**

- [_Amazon CloudWatch User Guide:_ Using Amazon CloudWatch dashboards](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Dashboards.html)
- [_Amazon Connect Administrator's Guide:_ Monitoring your instance using CloudWatch](https://docs.aws.amazon.com/connect/latest/adminguide/monitoring-cloudwatch.html)
