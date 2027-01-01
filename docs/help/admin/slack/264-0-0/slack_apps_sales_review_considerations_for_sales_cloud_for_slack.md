---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab0c9287a7b5e1909fa5e2a4915c107b20bb7c2a1ff26c89907c3a379ab81a36
title: Considerations for Sales Cloud for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_review_considerations_for_sales_cloud_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_review_considerations_for_sales_cloud_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d772df9cb2298254062c4eead513caf403eb78a201a50fbf867ef49c0a9fcdfa
description: Before setting up the app, learn about these product and installation considerations.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Considerations for Sales Cloud for Slack

Before setting up the app, learn about these product and installation considerations.

## Overall Sales Cloud for Slack Considerations

- Sales Cloud for Slack doesn't support Slack Connect channels, which are channels in your company workspace that include people outside of your company.
- Avoid changing Sales Cloud for Slack flows when you save a copy of the templates during notification setup. Editing a flow setting can prevent a notification from firing, or cause the notification text to mismatch the notification behavior. However, the feed channel flow Deals to Watch is customizable. See [Sales Cloud for Slack Notification Flows](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_notifications_flow_reference.htm&release=264.0.0&type=5 "Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.").

## Considerations for Installing Sales Cloud for Slack

- The Sales Cloud for Slack app can connect a single Slack workspace to a single Salesforce org. Before installing, plan for the workspace and org that you want to connect.
- Some Slack workspaces restrict app installation so that only Slack workspace admins can provide authorization.
- Slack workspaces can enable admin approval features where users can't directly install apps but can solicit their Slack admin for installation permission through a guided interface. Slack admins can then screen these requests and selectively approve for installation.