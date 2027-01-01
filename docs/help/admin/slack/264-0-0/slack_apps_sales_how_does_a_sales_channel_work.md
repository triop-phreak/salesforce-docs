---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10609bce44b8b194cd65da36b5804e850f1835334c7a51514b1909998c6969c3
title: How Does a Sales Channel Work?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_how_does_a_sales_channel_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_how_does_a_sales_channel_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c5ba4be66b3918aaaf964e4f1f9e21b1dce5aebfe8096d180c930850af1514a
description: Check out what a sales channel looks like and how it can help you and your sales team keep selling directly from Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# How Does a Sales Channel Work?

Check out what a sales channel looks like and how it can help you and your sales team keep selling directly from Slack.

Sales channels are notified about changes to opportunity records (1). Notifications are sent when the Amount, Stage, or Close Date fields are updated on an opportunity linked to the channel. The record details that other channel members can see (2) depends on the Record Detail Settings your Salesforce admin set for Slack apps in Salesforce Setup. The sales channel also provides one place to give status updates, share related records, post files, and ask questions about the sale (3).

![A sales channel with an opportunity notification, a restricted record name, and a post to the channel by a member about the deal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/sales_slack_sc_overview.png)

Members see each linked record pinned to the channel description. All members can quickly find, view, or edit those records, right from the sales channel.

![A Salesforce Account and a Salesforce Opportunity pinned to the sales channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/sales_slack_sc_pinned.png)

Channels can be public or private, to more precisely manage who’s involved in the sales process and when they’re brought into the conversation. And because the conversation is housed in Slack, team members can always access past conversations just by scrolling or searching the channel.

#### See Also

- [Best Practices for Creating Sales Channels](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_sc_best_pract.htm&release=264.0.0&type=5 "To avoid introducing duplicate channels and ensure that the channels you create are easy to find, follow these best practices before you start creating channels.")
- [Create Sales Channels from Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_sales_channels_from_slack.htm&release=264.0.0&type=5 "You can create sales channels in Slack from the Sales Cloud for Slack app. After creating the sales channel, open it and invite members.")
- [Create Sales Channels from Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_sales_channels_from_salesforce.htm&release=264.0.0&type=5 "You can create sales channels directly from opportunity or account records. Send invitations to team members while you’re creating the channel, or opt to invite members later from Slack.")
- [Data Access in Sales Cloud for Slack Notifications](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_data_access_in_sales_channel_notifications.htm&release=264.0.0&type=5 "Your Salesforce admin determines how much data is shared in reminder, sales channel, and feed channel notifications. The setting is set from the Record Detail Setting on the Enable Slack for Salesforce page in Setup. If you don’t have access to the record in Salesforce, you can’t access additional details about the notification.")
- [Setting Up Sales Cloud for Slack for Your Salesforce Users](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_set_up_sales_cloud_for_slack_parent.htm&release=264.0.0&type=5 "Get Salesforce users up and running with the Sales Cloud for Slack app. First, review the app considerations so you know what to expect with Sales Cloud for Slack. Next, complete some preparatory planning and configuration in Salesforce Setup to get your sales features ready to work with the app. Then enable Sales Cloud for Slack and configure its features, also in Salesforce Setup. Lastly, work with your Slack admin to install the app in your Slack workspace.")