---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9a51b4de1754383fb9ffac64568042f2f999d4e2507a690e102e527adcbddec
title: Create a Metric Alert in Log Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_metric_alert.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_metric_alert.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24411bbc8d0af391b7d2a45ed42b2b143d8f1595a26ded8ea0566325ce9cdd07
description: Notify your team when a supported B2C Commerce metric crosses a warning or critical threshold.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Metric Alert in Log Center

Notify your team when a supported B2C Commerce metric crosses a warning or critical threshold.

For Slack, PagerDuty, or Microsoft Teams, create the notification configuration before you create the alert.

- [Create a Slack Channel for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_slack_channel_for_log_center_alerts.htm&release=264.0.0&type=5 "To keep your teams aligned during incidents, set up Slack notifications in B2C Commerce.")
- [Create a PagerDuty Channel for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_pagerduty_channel_for_log_center_alerts.htm&release=264.0.0&type=5 "For on-call escalation and incident management, set up PagerDuty notifications in B2C Commerce. When you route Log Center notifications in B2C Commerce to PagerDuty, the alert's state lifecycle is mapped to a specific PagerDuty action and severity. Each alert monitor uses a unique deduplication key, so repeated triggers update the existing open incident instead of creating duplicate incidents.")
- [Create a Microsoft Teams Channel for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_microsoft_teams_channel_for_log_center_alerts.htm&release=264.0.0&type=5 "In B2C Commerce, use a Microsoft Teams notification channel to send Log Center alerts to a Teams chat or channel through a Power Automate workflow.")

Metrics Alerting is available as an open beta. For the metric families, notification timing, and who can create an alert, see [Metrics Alerting (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_alerting.htm&release=264.0.0&type=5 "Send a notification when a supported B2C Commerce metric crosses a warning or critical threshold. Use Metrics Alerting in Log Center to watch application, sales, API, and storefront health, and route the notification to email, Slack, PagerDuty, or Microsoft Teams.").

1. Log in to Log Center. For the ways to access Log Center, including from Business Manager, see [Access Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_start_log_center.htm&release=264.0.0&type=5 "Access B2C Commerce Log Center from a browser or from Business Manager.").
2. On the Alerts tab, go to **Alert Management**.
3. Click **Create Alert**, and then select the **Metrics** tab.
4. Enter an alert name and, optionally, a description. Select one or more realms, and select every tenant that the alert covers.
5. Select a metric family and a metric.
6. (Optional) To alert on selected values only, set the filters that appear for that metric.
    
    Some metric families, such as Open Commerce API (OCAPI), show filters after you select the metric. For OCAPI, the filters include **Category** and **API**. Select one or more values. Leave a filter empty to alert on every value combined.
7. From **Rule**, select the condition for the metric.
    
    For example, for system workload, select the rule that checks whether the value is above the threshold. If you set filters, select the rule that matches those filters.
8. Enter the warning and critical threshold values.
    
    The **Metric Preview** chart shows the last 24 hours of the metric with both thresholds, so you can check the values before you save.
9. Under **Notification Channel Type**, add one or more channels.
    
    You can notify more than one channel type from the same alert, such as email and Slack. For Slack, PagerDuty, and Microsoft Teams, select a configuration that includes every realm selected on the alert.
    
    1. For email, enter up to five recipient addresses. Press Enter, comma, or Tab after each address.
    2. For Slack, PagerDuty, or Microsoft Teams, select an existing notification configuration.
10. Select **Enabled**, and then click **Create**.

Log Center can take up to one minute to send the notification after a threshold breach. When the metric no longer breaches the threshold, the alert resolves and Log Center sends a resolution notification. If the alert stays open, then Log Center repeats the notification every four hours.