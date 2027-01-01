---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d70cae4d594af56a3716a350cbea47af012c6f48b79870cae87040bc390f673
title: Data Access in Sales Cloud for Slack Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_data_access_in_sales_channel_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_data_access_in_sales_channel_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c67c2d6e4bb9d9588434299d865f07a9895a38f118e2f86cfad41e6df76fba7
description: Your Salesforce admin determines how much data is shared in reminder, sales channel, and feed channel notifications. The setting is set from the Record Detail Setting on the Enable Slack for Salesforce page in Setup. If you don’t have access to the record in Salesforce, you can’t access additional details about the notification.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Data Access in Sales Cloud for Slack Notifications

Your Salesforce admin determines how much data is shared in reminder, sales channel, and feed channel notifications. The setting is set from the Record Detail Setting on the Enable Slack for Salesforce page in Setup. If you don’t have access to the record in Salesforce, you can’t access additional details about the notification.

If the setting is at the most restrictive level, notifications sent to the channel show the record’s object type and details about the notification. If you don’t have access to the record in Salesforce, you can’t access additional details about the record in Slack.

For example, in a sales channel, a notification like the following could be sent to a channel, and all members can see the notification. The record name is restricted, but users can see that the amount was updated on an opportunity record.

![A notification in Slack when the restricted setting is selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/slack_restricted_record.png)

If the setting is at the least restrictive level, channel users see the record’s object type, the notification details, and the opportunity name. For a list of what’s considered a notification detail see [Sales Cloud for Slack Notification Flows](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_notifications_flow_reference.htm&release=264.0.0&type=5 "Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.").

![A notification in Slack when the least restrictive setting is selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/slack_nonrestricted_record.png)