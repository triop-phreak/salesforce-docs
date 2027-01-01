---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e784e839cd70e3f7ba4c80c95e37fe43281ddcc6b0d3accacc2da1d5be5462d4
title: Create a Log Center Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_log_center_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_log_center_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77130679879e55fba4b20114a48aa7a00f390dd2195e2f8d2174c960d66df452
description: Monitor conditions and send notifications in B2C Commerce Log Center. Catch behavioral anomalies early, get notified when a log delivery pipeline fails, or create an alert for a specific incident.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Log Center Alert

Monitor conditions and send notifications in B2C Commerce Log Center. Catch behavioral anomalies early, get notified when a log delivery pipeline fails, or create an alert for a specific incident.

1. In Log Center, on the Alerts tab, go to **Alert Management**.
2. Click **Create Alert**.
3. Select your alert mode: **New Alert, Saved Search, Log Streaming, or Anomaly Detector** and enter the information.
    
    To alert on a supported Commerce Cloud metric, select the **Metrics** tab. See [Create a Metric Alert in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_metric_alert.htm&release=264.0.0&type=5 "Notify your team when a supported B2C Commerce metric crosses a warning or critical threshold.").
    
    You can create up to 50 log-based alerts. A metric alert doesn't count toward that limit. Notifications are automatically emailed to the alert creator’s email address. You can add up to five email recipients per alert.
    
    If you’re creating a new alert, select which realms to apply the alert. Users can view alerts if they have access to the realm regardless of who created the alert. If you need to change the realms that apply to an alert, delete the alert and create a new one.
    
    If you’re creating a Log Streaming alert, any user in the log stream’s Edit Permission List can edit or delete the alert.
    
    When you set criteria in the **Filters** field, the field suggests values that were previously seen for that category. If you enter a value that wasn’t seen before, it’s marked with a yellow-tinted highlight as a reminder to confirm that the value is correct.
    
    ![The alert filter value field for the Severity category showing a dropdown of previously seen values—fatal, error, warn, info, debug, and trace—with info highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_log_center_alert_filter_suggestions.png)
    
    ![Two filter values for the Severity category: info shown normally and the not-previously-seen value test marked with a yellow-tinted highlight as a reminder to confirm the value.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_log_center_alert_filter_unseen_value.png)
4. Click **Create**.

To keep your teams aligned during incidents, set up a Slack, Microsoft Teams, or PagerDuty channel.