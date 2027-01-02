---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35fecdf7fd3da1aa2bfd9457d311a1aac45cbd39fbe97a66e1a41848ca7c3281
title: Voice Customer Alerts with CloudWatch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-customer-alerts-overview.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0de8ca48cea3be2836670e9eb177d30e34fa402cc554ec4e7eec9d9a667bbae2
products:
  - Service Cloud Voice
---

# Voice Customer Alerts with CloudWatch

Ensure that your Voice implementation is running properly with the Amazon CloudWatch dashboards and alarms that we provide. Monitor the health of your contact center with two dashboards. Fine-tune the alarms so they trigger when something needs attention in your environment. Notify the right people about these events with the new RealtimeAlertEvent platform event.

This configuration applies to these telephony models:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

![Customer Alerts overview](https://developer.salesforce.com/media/voice-dev-guide/voice_cloudwatch_overview.png)

These customer alert features are available to all customers running version 8.0 or later of the Service Cloud Voice contact center in Amazon. To learn how to view or update your contact center, see [Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&type=5) in Salesforce Help.

- **[Customer Alerts Alarms](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-alarms.md)**


    Salesforce provides a set of alarms that you should fine-tune so that you can monitor the status of your contact center and get notified when important events are triggered. Some of these alarms are enabled by default, others must be enabled if you want them to operate in your environment.

- **[Customer Alerts Dashboards](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-dashboards.md)**


    Salesforce provides two CloudWatch custom dashboards to monitor potential issues with your contact center.

- **[Customer Alerts Platform Event](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-customer-alerts-event.md)**


    The RealtimeAlertEvent platform event notifies subscribers about triggered alarms in your Amazon Connect instance.

**See Also**

- [_Salesforce Help:_ Update Your Contact Center](https://help.salesforce.com/articleView?id=service.voice_update_cc.htm&type=5)
