---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4c75655330bf3c3221f59640c7496c32e75f79309e1c2dc413ef76a01d9ea62
title: Metrics Alerting (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_metrics_alerting.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_alerting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 396cdca5a7a6fd2ba1470f37da7c480beee8178ba1610f376021e79874587af7
description: Send a notification when a supported B2C Commerce metric crosses a warning or critical threshold. Use Metrics Alerting in Log Center to watch application, sales, API, and storefront health, and route the notification to email, Slack, PagerDuty, or Microsoft Teams.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Metrics Alerting (Beta)

Send a notification when a supported B2C Commerce metric crosses a warning or critical threshold. Use Metrics Alerting in Log Center to watch application, sales, API, and storefront health, and route the notification to email, Slack, PagerDuty, or Microsoft Teams.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Metrics Alerting is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Metrics Alerting is available as an open beta. No additional license is required. When a metric breaches a warning or critical threshold, Log Center sends a notification to the channels on the alert. A notification can take up to one minute after the breach. If the alert stays open, then Log Center repeats the notification every four hours. When the metric no longer breaches the threshold, the alert resolves and Log Center sends a resolution notification.

Review metric definitions and trends on the [Metrics Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_dashboard.htm&release=264.0.0&type=5 "Use the Metrics Dashboard to monitor your B2C Commerce storefront performance, security, and resource utilization. The dashboard improves developer productivity, reduces mean-time to resolution, and streamlines troubleshooting. The metrics that you can monitor include metrics for application performance, sales, embedded content delivery network (eCDN), B2C Commerce API (Shopper Commerce API (SCAPI)) and SCAPI hooks, and Managed Runtime."). Create alerts from the metrics listed on the Metrics tab. The beta catalog doesn't include every dashboard metric. Embedded CDN (eCDN) metrics stay on the dashboard.

Each alert uses one metric and one rule from the catalog. A rule is the condition for that metric, such as a value above the threshold. For a metric family that supports filters, such as Open Commerce API (OCAPI), you can limit the alert to selected values. Leave a filter empty to alert on the combined value for that metric.

## Metric Families in the Beta Catalog

The Metrics tab lists the metrics you can select in each family.

Beta Metric Families  
| Metric Family | Examples |
| --- | --- |
| [Overall Application](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_overall_app.htm&release=264.0.0&type=5 "All users can view traffic and performance metrics for their B2C Commerce sites, such as requests, sessions, and system workload. These metrics help website administrators and DevOps monitor performance of all sites.") | Total platform requests, storefront requests, sessions, response time, emails sent, and system workload. |
| [Sales](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_sales.htm&release=264.0.0&type=5 "All users can view live B2C Commerce sales metrics, such as the number of orders and baskets created.") | Orders, basket creations, and basket updates. |
| Third Party Service | Call volume, 95th-percentile call duration, and remote exceptions. |
| OCAPI | Call volume, average duration, and errors. Some OCAPI metrics include Category and API filters. |
| [B2C Commerce API (SCAPI)](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_scapi.htm&release=264.0.0&type=5 "SCAPI metrics help website administrators and DevOps teams monitor and analyze the performance of API calls. They help identify issues with APIs, such as long-running API calls or bad cache hit rates. SCAPI metrics appear in the Metrics Dashboard with a delay of up to 10 minutes.") | Calls, request latency, response counts by status code, and cache-hit statistics. |
| [SCAPI Hooks](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_scapi_hooks.htm&release=264.0.0&type=5 "SCAPI Hook metrics help website administrators and DevOps teams monitor and analyze the performance of SCAPI hooks. These metrics help identify issues with slow performance and failures of SCAPI hooks. SCAPI Hook metrics appear in the Metrics Dashboard with a delay of up to 10 minutes.") | Hook execution times and hook errors. |
| [Managed Runtime](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_managed_runtime.htm&release=264.0.0&type=5 "For teams that operate B2C Commerce experiences based on Composable Storefront, Managed Runtime metrics help website administrators, DevOps teams, and security professionals monitor and optimize performance, security, and resource utilization. These CDN and application metrics are crucial for optimizing website performance, security, and reliability. By actively monitoring these metrics, website administrators can detect issues early, enhance caching efficiency, reduce costs, and improve the user experience.") | Request count, cache hits, error rate, server-side rendering invocations, and request time. |
| Controller | Pipeline execution volume and average duration. |

## Notification Channels

Enter up to five email addresses on the alert. For Slack, PagerDuty, and Microsoft Teams, select a notification configuration that you already created. Log alerts, anomaly detection, and metric alerts share those configurations.

A notification configuration applies to one or more realms. An alert can use that configuration only when the configuration includes every realm selected on the alert.

The same Log Center roles that can create a log or anomaly alert can create a metric alert, and only for the realms that the role can access. See [Access Control for Log Center Alerts](https://help.salesforce.com/s/articleView?id=cc.b2c_access_control_for_log_center_alerts.htm&release=264.0.0&type=5 "Verify that your role allows alert creation and management in B2C Commerce Log Center.").

A metric alert doesn't count toward the limit of 50 log-based alerts.

To create an alert, see [Create a Metric Alert in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_metric_alert.htm&release=264.0.0&type=5 "Notify your team when a supported B2C Commerce metric crosses a warning or critical threshold.").

- **[Create a Metric Alert in Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_metric_alert.htm&release=264.0.0&type=5)**  
    Notify your team when a supported B2C Commerce metric crosses a warning or critical threshold.