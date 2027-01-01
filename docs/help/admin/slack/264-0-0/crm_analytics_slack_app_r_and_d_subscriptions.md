---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e69486b9c5ca9e43b7f725f64bb399070d12339991ed90b360512fa1418fe883
title: Import and Add Recipients to Lightning Report and Dashboard Subscriptions in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/crm_analytics_slack_app_r_and_d_subscriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.crm_analytics_slack_app_r_and_d_subscriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24e1b1947a47169e49dcf1e636714a78b04824ebe16f0661a425babb4e433689
description: Subscribe to reports and dashboards to get refreshed results on set schedules. Subscriptions are set on reports and dashboards in Lightning Experience. To receive subscriptions in Slack, simply import them. After subscriptions are imported, you can share them with others in Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Import and Add Recipients to Lightning Report and Dashboard Subscriptions in Slack

Subscribe to reports and dashboards to get refreshed results on set schedules. Subscriptions are set on reports and dashboards in Lightning Experience. To receive subscriptions in Slack, simply import them. After subscriptions are imported, you can share them with others in Slack.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_tip.png)

Tip To learn more about subscriptions to reports, see [Schedule and Subscribe to Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_subscribe_overview.htm&type=5&language=en_US). To learn more about subscriptions to dashboards, see [Subscribe to or Schedule Dashboards](https://help.salesforce.com/s/articleView?id=analytics.dashboards_subscribe_overview.htm&type=5&language=en_US).

**Import Subscriptions**

If you have active subscriptions in Lightning Experience, you can import them. The subscriptions are then sent to the Messages tab on the schedule you specified for the report or dashboard.

To import subscriptions:

1. On the Home tab, click **View & Manage Subscriptions**.
2. Click **Import Subscriptions**.

After importing subscriptions to Slack, subsequent subscriptions that you create in Lightning Experience import to Slack automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note When subscriptions are imported to Slack, you're the only recipient. To add other recipients in Slack, continue with the next section, Send Subscriptions to Others.

**Send Subscriptions to Others**

Specify people and channels in Slack to receive your subscriptions. To send subscriptions:

1. On the Home tab, click **View & Manage Subscriptions**. Alternatively, enter /analytics-lx-rpt-subscriptions (for reports) or /analytics-lx-db-subscriptions (for dashboards) in the message field anywhere in Slack.
2. Next to the subscription you want to send, open the menu and select **Edit**.
3. Add or remove recipients.
4. Click **Done**.

**Remove Subscriptions**

To stop subscriptions from appearing in Slack:

1. On the Home tab, click **View & Manage Subscriptions**. Alternatively, enter /analytics-lx-rpt-subscriptions (for reports) or /analytics-lx-db-subscriptions (for dashboards) in the message field anywhere in Slack.
2. Next to the subscription you want to remove, open the menu and select **Edit**.
3. Remove all recipients, including yourself.
4. Click **Done**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Removing subscriptions from Slack doesn’t affect your subscriptions in Lightning Experience.