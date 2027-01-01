---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fa422ed3bbd9277b76ea5bcae0ca60b00a7bddc9a1b385593bd976c04688751
title: Subscribe to CRM Analytics Dashboards in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/crm_analytics_slack_app_subscriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.crm_analytics_slack_app_subscriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9325d4fecc5ebfebf191cf5c52e762a252707eec51e7a2cbf18c7d40231a7586
description: Schedule regular delivery of dashboard snapshots. When viewing a CRM Analytics dashboard in Slack, you can subscribe to it and specify the delivery schedule and Slack recipients. The subscription runs the dashboard at your scheduled times (in your org’s time zone) and delivers fresh snapshots to you and your selected recipients.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Subscribe to CRM Analytics Dashboards in Slack

Schedule regular delivery of dashboard snapshots. When viewing a CRM Analytics dashboard in Slack, you can subscribe to it and specify the delivery schedule and Slack recipients. The subscription runs the dashboard at your scheduled times (in your org’s time zone) and delivers fresh snapshots to you and your selected recipients.

**Create Subscriptions**

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)

Important Before a subscription is delivered, a snapshot of the dashboard is generated. The snapshot is your view, with your default start values, saved view, and row level security predicates applied. If you send the subscription to teammates or channels, they get the snapshot of your personal view, including any confidential data.

To create a subscription to a dashboard:

1. Click the three dots next to the dashboard to open its action menu.
2. Select **Subscribe**.
3. Select the days, time, and if applicable, additional people or channels to receive the subscription.
    
    Important: The hour options are Pacific Time. Convert to your time zone when selecting hours. For example, if you want your subscription to arrive at 10:00 AM Eastern Time, select 7:00 AM.
4. Specify whether to include a snapshot of the dashboard in the subscription post. If the dashboard has saved views, select the view to appear with the subscription. Note: Lightning Web Components within dashboards don't appear in snapshots posted in Slack.
5. Click **Done**.

If you included a snapshot with a subscription, your recipients have these options:

- View and download as PDF
- Open the item in Salesforce

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Recipients receive a snapshot of the dashboard, not the saved view. The "Open in Salesforce" link directs them to their default dashboard view, not the dashboard creator's saved view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note The limit on concurrent dashboard subscriptions, including subscriptions to multiple saved views of a single dashboard, is 10 per user. The limit on dashboard subscriptions per hour per org is 500.

**Edit Subscriptions**

Subscriptions are automatically enabled when created. To disable a subscription or change its options:

1. On the Home tab, click **View & Manage Subscriptions**. Alternatively, enter the /analytics-crma-subscriptions command in the message field anywhere in Slack.
2. Next to the subscription you want to edit, open the menu and select **Edit**.
3. Update status, days, time, recipients, and snapshot options, as needed.
4. Click **Done**.

**Delete Subscriptions**

To delete a subscription to a dashboard:

1. On the Home tab, click **View & Manage Subscriptions**. Alternatively, enter the /analytics-crma-subscriptions command in the message field anywhere in Slack.
2. Next to the subscription you want to delete, open the menu and select **Delete**.
3. In the confirmation box, click **Yes**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Deleting a subscription in the CRM Analytics for Slack app stops the subscription in Slack. It doesn’t affect your dashboards or subscriptions in CRM Analytics.