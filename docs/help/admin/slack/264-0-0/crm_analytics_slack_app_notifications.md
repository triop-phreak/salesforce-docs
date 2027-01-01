---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28d865e3e4849fedf2069726ca30066d25cfb39ed74bc89116ef0ad79ce81fbd
title: Import and Add Recipients to CRM Analytics Notifications in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/crm_analytics_slack_app_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.crm_analytics_slack_app_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dcc04391bc9a5203d13b2af5cb189554c53c768ff0b755bbb5bb822ed861884
description: With notifications, you can learn about changes to your business metrics and get notified when data conditions are met. Notifications are set on dashboard widgets in CRM Analytics. To receive notifications in Slack, simply import them. After notifications are imported, you can share them with others in Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Import and Add Recipients to CRM Analytics Notifications in Slack

With notifications, you can learn about changes to your business metrics and get notified when data conditions are met. Notifications are set on dashboard widgets in CRM Analytics. To receive notifications in Slack, simply import them. After notifications are imported, you can share them with others in Slack.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_tip.png)

Tip To learn more about CRM Analytics notifications, see [Set and Send Smart Notifications](https://help.salesforce.com/s/articleView?id=analytics.bi_notifications.htm&type=5&language=en_US).

**Import Notifications**

If you have active notifications in CRM Analytics, you can import them and then the notifications are sent to the Messages tab. To import notifications:

1. On the Home tab, click **View & Manage Notifications**. Alternatively, enter the /analytics-crma-notifications command in the message field anywhere in Slack.
2. Click **Import Notifications**.

After importing notifications to Slack, subsequent notifications that you create in CRM Analytics import to Slack automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note When notifications are imported to Slack, you're the only recipient. To add other recipients in Slack, continue with the next section, Send Notifications to Others.

**Send Notifications to Others**

Specify people and channels in Slack to receive your notifications. To send notifications:

1. On the Home tab, click **View & Manage Notifications**. Alternatively, enter the /analytics-crma-notifications command in the message field anywhere in Slack.
2. Next to the notification you want to send, open the menu and select **Edit**.
3. Add or remove recipients.
4. Click **Done**.

**Remove Notifications**

To stop notifications from appearing in Slack:

1. On the Home tab, click **View & Manage Notifications**. Alternatively, enter the /analytics-crma-notifications command in the message field anywhere in Slack.
2. Next to the notification you want to remove, open the menu and select **Edit**.
3. Remove all recipients, including yourself.
4. Click **Done**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Removing notifications from Slack doesn’t affect your notifications in CRM Analytics.