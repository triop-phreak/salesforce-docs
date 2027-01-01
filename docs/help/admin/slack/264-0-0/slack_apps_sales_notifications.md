---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 226740be9aa9eeb58213eb8d294357ca104eb14878a69a556a4712599365753f
title: Setting Up Sales Cloud for Slack App Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cf99da8578692ecbdda90185cd72462e1975e83a3dbed8915e7af6736a1f04e
description: Set up record reminders, and activate sales and feed channel notifications. First, decide which Sales Cloud for Slack reminders and notifications that you want to set up. Then activate flows for those notifications using the Salesforce feature Flow Builder.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Setting Up Sales Cloud for Slack App Notifications

Set up record reminders, and activate sales and feed channel notifications. First, decide which Sales Cloud for Slack reminders and notifications that you want to set up. Then activate flows for those notifications using the Salesforce feature Flow Builder.

1. **[Sales Cloud for Slack Notification Flows Reference](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_notifications_flow_reference.htm&release=264.0.0&type=5)**  
    Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.
2. **[Customizable Sales Channel Notifications](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_customizable_sales_channel_notification.htm&release=264.0.0&type=5)**  
    You can create and customize notifications for your sales channels to accommodate notification types, notification time frames, and alternate objects.
3. **[Create a Sales Channel Notification Type](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_create_a_sales_channel_notification_type.htm&release=264.0.0&type=5)**  
    Set up notification types to accompany sales channel notification flows.
4. **[Activate Sales Cloud for Slack Notifications​​ in Flow Builder](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_premade_notifications.htm&release=264.0.0&type=5)**  
    After you choose the Sales Cloud for Slack notifications that you want to set up for your users, here’s how you activate them in Flow Builder.
5. **[Customize the Message of a Sales Channel Notification](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_create_sales_channel_notifications.htm&release=264.0.0&type=5)**  
    You can create sales channels in Slack from the Sales Cloud for Slack app. After creating the sales channel, open it and invite members. These channels send automated messages on a timeline you customize or in response to changes in records. You can change the message they send out by modifying notification types and the flows that send them.
6. **[Manage the Time Frame in Sales Channel Notification Flows](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_modify_notification_time_frame.htm&release=264.0.0&type=5)**  
    Sales channels send automated messages on a preconfigured time frame. This time frame is preconfigured on the three flows we provide with Sales Cloud for Slack. To use a different time frame, you modify the notification flow.