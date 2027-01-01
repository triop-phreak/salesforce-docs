---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02abfe2b6339565296072f17a48d54c64fc6566216e145f25e68a72418d89d7c
title: Staying Informed with Feed Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_stay_informed_with_feed_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_stay_informed_with_feed_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ab24d29af1b484f45d0797e78f7c8c572cd517ef8ec025be42d1abe45464780
description: "Slack isn’t only for chatting. Feed channels keep you in the loop about the deals that are most important to your company. To get started, join the #deals-to-watch and #deals-won channels. Feed channel members are notified when changes are made to qualifying Salesforce opportunities. If you can’t find these channels, ask your sales manager or Salesforce admin whether they’ve been set up for you or whether your admin gave them different names."
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Staying Informed with Feed Channels

Slack isn’t only for chatting. Feed channels keep you in the loop about the deals that are most important to your company. To get started, join the #deals-to-watch and #deals-won channels. Feed channel members are notified when changes are made to qualifying Salesforce opportunities. If you can’t find these channels, ask your sales manager or Salesforce admin whether they’ve been set up for you or whether your admin gave them different names.

The deals to watch feed channel notifies members when a Salesforce opportunity within a certain probability and amount range is created or updated. Salesforce admins can customize the probability percentage and range that triggers notifications.

The deals won feed channel notifies members when the probability of a Salesforce opportunity is updated to 100. If you are using the default settings for the Stage field, probability is updated to 100 when the field is set to Closed Won.

![Deals Won feed channel in Slack with a Deal Won notification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/sales_slack_fc_overview.png)

- **[Customize the Deals to Watch Feed Channel](https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_customize_deals_to_watch.htm&release=264.0.0&type=5)**  
    The deals to watch feed channel notifies members when a Salesforce opportunity within a certain probability and amount range is created or updated. Salesforce admins can customize the probability percentage and range that triggers notification. Customize which opportunity changes trigger feed channel notifications using Flow Builder.

#### See Also

- [Data Access in Sales Cloud for Slack Notifications](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_data_access_in_sales_channel_notifications.htm&release=264.0.0&type=5 "Your Salesforce admin determines how much data is shared in reminder, sales channel, and feed channel notifications. The setting is set from the Record Detail Setting on the Enable Slack for Salesforce page in Setup. If you don’t have access to the record in Salesforce, you can’t access additional details about the notification.")
- [Create Sales Channels from Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_sales_channels_from_slack.htm&release=264.0.0&type=5 "You can create sales channels in Slack from the Sales Cloud for Slack app. After creating the sales channel, open it and invite members.")
- [Create Sales Channels from Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_create_sales_channels_from_salesforce.htm&release=264.0.0&type=5 "You can create sales channels directly from opportunity or account records. Send invitations to team members while you’re creating the channel, or opt to invite members later from Slack.")
- [Setting Up Sales Cloud for Slack for Your Salesforce Users](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_set_up_sales_cloud_for_slack_parent.htm&release=264.0.0&type=5 "Get Salesforce users up and running with the Sales Cloud for Slack app. First, review the app considerations so you know what to expect with Sales Cloud for Slack. Next, complete some preparatory planning and configuration in Salesforce Setup to get your sales features ready to work with the app. Then enable Sales Cloud for Slack and configure its features, also in Salesforce Setup. Lastly, work with your Slack admin to install the app in your Slack workspace.")