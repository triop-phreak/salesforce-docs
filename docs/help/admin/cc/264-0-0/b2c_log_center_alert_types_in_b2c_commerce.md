---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2adfb8934fa23b740a76c4a53e25311f4dd3ddd1417428ef873d0a23322529
title: Log Center Alert Types in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_log_center_alert_types_in_b2c_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_log_center_alert_types_in_b2c_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd4fba8abacec399f27b14b0632295ce40b7bb5b4f8af381283af857fc383dd
description: To determine the best method for monitoring your environment, review the available alert types in this table.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Log Center Alert Types in B2C Commerce

To determine the best method for monitoring your environment, review the available alert types in this table.

Alert Types   
| Alert Type | What It Monitors | When to Use |
| --- | --- | --- |
| New Alert | Custom log queries and event searches that you configure directly from the Alerts page. | Build a custom, purpose-specific alert from scratch. |
| Saved Search | Results of an existing saved log search query. | Receive alerts on a search configuration that you run on a regular basis. |
| Log Streaming | Real-time operational health of your log stream pipelines. | Receive immediate notifications when a log delivery pipeline fails. |
| Anomaly Detection | Unusual or irregular log patterns using built-in AI baseline detection. | Catch behavioral anomalies that you can't define with static, numeric thresholds. |
| Metrics | Supported Commerce Cloud metrics, using a warning threshold and a critical threshold. Available as an open beta. Embedded CDN (eCDN) metrics aren't included. | Get notified when application, sales, API, or storefront metrics cross a threshold you set. See [Metrics Alerting (Beta)](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_alerting.htm&release=264.0.0&type=5 "Send a notification when a supported B2C Commerce metric crosses a warning or critical threshold. Use Metrics Alerting in Log Center to watch application, sales, API, and storefront health, and route the notification to email, Slack, PagerDuty, or Microsoft Teams."). |