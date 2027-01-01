---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3410dc84b0fccf2a400ced18d23e785a643f88c1a0447a732d951bb52afa3a8
title: Log Center Alerts in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_log_center_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_log_center_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4d2de56bbfe0ee847fb3203801a8a8824583dc01ad5c1a933ebbd0cfc223cd9
description: Monitor custom alerts across all Log Center data sources from a centralized interface. Configure notifications to identify application performance degradations before they affect your users, and route alerts via email, Slack, Microsoft Teams, and PagerDuty to help your teams respond to critical system events.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Log Center Alerts in B2C Commerce

Monitor custom alerts across all Log Center data sources from a centralized interface. Configure notifications to identify application performance degradations before they affect your users, and route alerts via email, Slack, Microsoft Teams, and PagerDuty to help your teams respond to critical system events.

![Alert Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_unified_alert.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can’t delete a notification channel while one or more alerts use it. Before you delete the channel, remove it from those alerts or delete the alerts that use it.

![The Confirm Delete dialog showing an error that the notification channel can't be deleted because it's still used by the listed alerts, which must be unlinked from the channel before deleting it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_log_center_notification_channel_delete_blocked.png)

- **[Log Center Alert Types in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center_alert_types_in_b2c_commerce.htm&release=264.0.0&type=5)**  
    To determine the best method for monitoring your environment, review the available alert types in this table.
- **[Metrics Alerting (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_alerting.htm&release=264.0.0&type=5)**  
    Send a notification when a supported B2C Commerce metric crosses a warning or critical threshold. Use Metrics Alerting in Log Center to watch application, sales, API, and storefront health, and route the notification to email, Slack, PagerDuty, or Microsoft Teams.
- **[Create a Log Center Alert](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_log_center_alert.htm&release=264.0.0&type=5)**  
    Monitor conditions and send notifications in B2C Commerce Log Center. Catch behavioral anomalies early, get notified when a log delivery pipeline fails, or create an alert for a specific incident.
- **[Create a Slack Channel for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_slack_channel_for_log_center_alerts.htm&release=264.0.0&type=5)**  
    To keep your teams aligned during incidents, set up Slack notifications in B2C Commerce.
- **[Create a PagerDuty Channel for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_pagerduty_channel_for_log_center_alerts.htm&release=264.0.0&type=5)**  
    For on-call escalation and incident management, set up PagerDuty notifications in B2C Commerce. When you route Log Center notifications in B2C Commerce to PagerDuty, the alert's state lifecycle is mapped to a specific PagerDuty action and severity. Each alert monitor uses a unique deduplication key, so repeated triggers update the existing open incident instead of creating duplicate incidents.
- **[Create a Microsoft Teams Channel for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_microsoft_teams_channel_for_log_center_alerts.htm&release=264.0.0&type=5)**  
    In B2C Commerce, use a Microsoft Teams notification channel to send Log Center alerts to a Teams chat or channel through a Power Automate workflow.
- **[How Notification Channels Respond to Alert States](https://help.salesforce.com/s/articleView?id=cc.b2c_how_notification_channels_respond_to_alert_states.htm&release=264.0.0&type=5)**  
    How a notification channel in B2C Commerce responds to an alert is based on the alert state. An anomaly detection alert fires once when an anomaly is detected and doesn’t track whether a condition persists or is cleared.
- **[Access Control for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_access_control_for_log_center_alerts.htm&release=264.0.0&type=5)**  
    Verify that your role allows alert creation and management in B2C Commerce Log Center.
- **[Troubleshoot Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_log_center_alerts.htm&release=264.0.0&type=5)**  
    If you’re missing Log Center notifications in B2C Commerce, check these likely causes and fixes.