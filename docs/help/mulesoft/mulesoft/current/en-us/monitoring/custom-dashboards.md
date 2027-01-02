---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59503d9296870ca75fcef790e65454369b916401ba7ef20370eaf3e3e7c7c458
title: Using Custom Dashboards to Monitor Metrics
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/custom-dashboards.md
canonical_url: https://docs.mulesoft.com/monitoring/custom-dashboards
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 126c6f7c0610d8c6c85c4e2be267cc7b1578e0f04e3f6e604127b70efdc4624c
description: Create and use custom dashboards in MuleSoft Anypoint Monitoring to visualize the app and API metrics that matter most to your organization.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Create and use custom dashboards in MuleSoft Anypoint Monitoring to visualize the app and API metrics that matter most to your organization.
keywords: MuleSoft, Anypoint Monitoring, custom dashboards, dashboard creation, metrics visualization, Mule app dashboards, API dashboards, no-data troubleshooting
---

# Using Custom Dashboards to Monitor Metrics

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use custom dashboards in Anypoint Monitoring to monitor the resources and metrics you choose across
your Mule apps and APIs. For standard, predefined dashboards, see
[Anypoint Insights](https://docs.mulesoft.com/monitoring/anypoint-insights).

## Custom Dashboards

<table><colgroup><col></colgroup><tbody><tr><td><p><span><img src="https://docs.mulesoft.com/monitoring/_images/info.png" alt="info" width="15" height="15" title="This feature requires an Advanced or Titanium subscription."></span> Availability: <a href="https://docs.mulesoft.com/monitoring/#billing">Advanced and Titanium tiers only</a></p></td></tr></tbody></table>

Custom dashboards in Anypoint Monitoring combine important metrics and data points on one screen.
Specify the resources and metrics to monitor so you can:

- Correlate diverse metrics

- Perform comparative analysis

- Differentiate between regular trends and anomalies

- Isolate issues quickly

For example, you can compare live data with historic data to detect anomalies and expedite
troubleshooting.

## Causes of No Data Points Messages for Dashboards

A dashboard in Anypoint Monitoring returns **No data points** when no data is available. These
scenarios commonly cause the **No data points** message to appear:

- You selected an incorrect time range.

  For example, the app started yesterday, and you selected a day from the past week as your time
  range.

- You removed the Monitoring property from the runtime.

- The application has stopped.

- You selected a time range that is outside the retention policy for a metric.

  For example, API path or client IP metrics show only the last hour, and you selected yesterday as
  the time range.

- You used an incorrect query.

  For example, when using custom dashboards, you selected two app IDs at the same time using the
  query `WHERE app_id = app_1 AND app_id = app_2`.

## See Also

- [Configuring Custom Dashboards](https://docs.mulesoft.com/monitoring/dashboard-custom-config)

- [Anypoint Insights](https://docs.mulesoft.com/monitoring/anypoint-insights)
