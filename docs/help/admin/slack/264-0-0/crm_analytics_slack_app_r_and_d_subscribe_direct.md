---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fafbce4102e021dacf302550116912a7008d978c03a103dce3639bb1f38ebac3
title: Subscribe to Lightning Reports and Dashboards in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/crm_analytics_slack_app_r_and_d_subscribe_direct.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.crm_analytics_slack_app_r_and_d_subscribe_direct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e390c84c215739ba7f0996ccddbf409a0c5dfc9719edc35f64219a0827394b3a
description: Get reports and dashboards that you want to see regularly by subscribing for yourself and others in the CRM Analytics for Slack app. A subscription refreshes the report or dashboard on a schedule that you set and posts a snapshot of the item to you and your specified recipients in Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Subscribe to Lightning Reports and Dashboards in Slack

Get reports and dashboards that you want to see regularly by subscribing for yourself and others in the CRM Analytics for Slack app. A subscription refreshes the report or dashboard on a schedule that you set and posts a snapshot of the item to you and your specified recipients in Slack.

**Create Subscriptions**

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)

Important Before a subscription is delivered, a snapshot of the item is generated. The snapshot is your personal view, with your security predicates applied. If you send the subscription to teammates or channels, be aware that they get the snapshot of your view, including any confidential data.

To create a subscription:

1. Click the three dots next to an item to open its action menu.
2. Select **View Details**.
3. In the Details window, click **Subscribe**.
4. Select the days, time, and if applicable, additional people or channels to receive the subscription.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)
    
    Note Select the time based on your local time zone. For example, if you want your subscription to arrive at 10:00 AM Eastern Time, select 10:00 AM.
5. Click **Done**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note You can subscribe to up to 7 reports or dashboards in Slack. These subscriptions are in addition to subscriptions imported from Lightning Experience, where you can have subscriptions for up to 5 reports and 5 dashboards.

**Edit Subscriptions**

Subscriptions are automatically enabled when created. To disable a subscription or change its options:

1. On the Home tab, click **View & Manage Subscriptions**. Alternatively, enter /analytics-lx-rpt-subscriptions (for reports) or /analytics-lx-db-subscriptions (for dashboards) in the message field anywhere in Slack.
2. Next to the subscription you want to edit, open the menu and select **Edit**.
3. Update status, days, time, and recipients, as needed.
4. Click **Done**.

**Delete Subscriptions**

To delete a subscription:

1. On the Home tab, click **View & Manage Subscriptions**. Alternatively, enter /analytics-lx-rpt-subscriptions (for reports) or /analytics-lx-db-subscriptions (for dashboards) in the message field anywhere in Slack.
2. Next to the subscription you want to delete, open the menu and select **Delete**.
3. In the confirmation box, click **Yes**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Deleting a subscription in the CRM Analytics for Slack app stops the subscription in Slack. It doesn’t affect your reports, dashboards, or subscriptions in Salesforce.