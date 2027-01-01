---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bf4324ddf8b47ef7ea9f91b4616763a6f1db790cce53442e0d17d6c8a58b221
title: Custom Notifications in Care Coordination for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_custom_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_custom_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20da292147e1c4ee36b741f5e37064de3502315403e6d7a502392f88b9116c1
description: In addition to the notifications included with Care Coordination for Slack, you can also configure custom notifications for any object that references patients. Configure custom notifications by creating a custom notification type and then cloning and modifying an out-of-the-box notification flow.
products:
  - Health
release: "264"
---
# Custom Notifications in Care Coordination for Slack

In addition to the notifications included with Care Coordination for Slack, you can also configure custom notifications for any object that references patients. Configure custom notifications by creating a custom notification type and then cloning and modifying an out-of-the-box notification flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important When you create and use custom notifications, the title and body of the custom push notification may be saved to and processed by Google, Microsoft, and/or Apple. Salesforce isn’t responsible for the privacy and security practices of third-party systems or applications like Google Cloud Messaging or Apple Push Notification Service.

1. **[Create a Custom Notification Type](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_create_custom_notification_types.htm&release=264.0.0&type=5)**  
    Custom notification types define the text your users see when they get a notification of that type. They also create custom action elements in the Flow Builder to send the right notifications to Slack.
2. **[Clone and Configure Custom Notification Flows](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_clone_and_configure_flows.htm&release=264.0.0&type=5)**  
    Cloning our out-of-the-box flows saves you the trouble of designing new flows from scratch. Open one of our regular or critical notification flows in the Flow Builder, clone it, and modify the clone’s object, trigger condition, fields, and actions as necessary.