---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c28dfa8f9b0128b0c76439d3b391cd026688851cc27832b84cf6616307a40cde
title: Anypoint Monitoring Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/index.md
canonical_url: https://docs.mulesoft.com/monitoring/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cc920efece0f7ac88b957dfdbde5b40fe2fb2cd859fd9f5d82fad22774e86190
description: MuleSoft Anypoint Monitoring provides visibility into Mule apps, APIs, and agentic assets through metrics, logs, traces, alerts, and dashboards across Anypoint Platform environments.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: MuleSoft Anypoint Monitoring provides visibility into Mule apps, APIs, and agentic assets through metrics, logs, traces, alerts, and dashboards across Anypoint Platform environments.
keywords: MuleSoft, Anypoint Monitoring, overview, metrics, logs, traces, alerts, dashboards, Mule apps, APIs, agentic assets, Anypoint Platform
---

# Anypoint Monitoring Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Monitoring provides visibility into the performance, health, and behavior of your Mule
apps, APIs, and agentic assets across all Anypoint Platform environments.

Operations and development teams use the monitoring tools to diagnose issues and prescribe solutions
to behavior that negatively impacts digital performance. The monitoring tools are designed to reduce
the time to identify and resolve these issues through aggregated metrics, data visualization tools,
alerts for issues, and a log aggregation system. Specifically, Anypoint Monitoring provides ways to:

- Aggregate and map metrics across dependent systems in real-time.

- Configure dashboards and alerts to reduce the mean time to identification of issues (MTTI).

- Store and search log data at scale.

> [!NOTE] Anypoint Monitoring provides application-level metrics for Mule apps and APIs. VPC-level
> network traffic and monthly outbound byte totals aren’t available. For details on metrics scope
> and how to estimate traffic using the Metrics API, see
> [Anypoint Monitoring FAQ](https://docs.mulesoft.com/monitoring/am-faq#vpc-traffic-metrics).

## Monitoring Features by Control Plane

Anypoint Monitoring feature availability depends on the control plane for your Anypoint Platform
instance and your [Anypoint Platform package or plan](#billing). Data isn’t shared across the
separate instances of Anypoint Platform.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Anypoint Monitoring Feature</th><th><a href="https://anypoint.mulesoft.com/monitoring">US</a>, <a href="https://eu1.anypoint.mulesoft.com/monitoring">EU</a> Clouds</th><th><a href="https://ca1.platform.mulesoft.com/monitoring">Canada</a>, <a href="https://jp1.platform.mulesoft.com/monitoring">Japan</a> Clouds</th><th><a href="https://in1.platform.mulesoft.com/monitoring">India</a> Cloud, <a href="https://au1.platform.mulesoft.com/monitoring">Australia</a> Cloud, <a href="https://gb1.platform.mulesoft.com">UK</a> Cloud (Great Britain)</th><th><a href="https://br1.platform.mulesoft.com/login">Brazil</a> Cloud</th></tr></thead><tbody><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/alerts-hf">Alerts</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-insights">Anypoint Insights</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/custom-dashboards">Custom Dashboards</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-custom-metrics-connector">Custom metrics</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/logs">Logging features</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/tools">Notifications</a> (<strong>Tools</strong>)</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/reports">Reports</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/telemetry-exporter">Telemetry exports</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/traces">Traces</a></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>No</p></div></div></td></tr></tbody></table>

For more information about MuleSoft Government Cloud and Anypoint Platform Private Cloud Edition
(Anypoint Platform PCE), see
[Control Plane Hosting Options](https://docs.mulesoft.com/hosting-home/#control-plane-hosting-options).

### Anypoint Insights

Monitor performance data and issues across your deployed Mule apps and APIs (_entities_), and get
detailed insights on specific deployments.

See [Monitoring Metrics from Anypoint Insights](https://docs.mulesoft.com/monitoring/anypoint-insights).

### Log Management

Manage logs and log data for your deployments with these logging features:

- [Log Searches](#log-search)

- [Log Points](#log-points)

- [Raw Data Downloads](#raw-data-downloads)

Support for logging features can vary by Anypoint Platform cloud. For details, see
[Monitoring Features by Control Plane](#features).

#### Log Searches

<table><colgroup><col></colgroup><tbody><tr><td><p><span><img src="https://docs.mulesoft.com/monitoring/_images/info.png" alt="info" width="15" height="15" title="This feature requires a Usage-based or Titanium subscription."></span> Availability: <a href="#billing">Usage-based and Titanium tiers only</a></p></td></tr></tbody></table>

Search for and review logs from across your deployed applications.

See [Using Logs in Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs).

> [!NOTE] Log search limited to individual apps is available to all subscription tiers in Runtime
> Manager for apps deployed to CloudHub and CloudHub 2.0. You can navigate to Runtime Manager, open
> the app, and then click **Logs**.
>
> The log aggregator system holds raw operational data and records events that occur in the
> operating system or Mule app. Log aggregation compiles, organizes, and indexes log files to
> facilitate management, searching, and analysis. Aggregated logs complement the monitoring system
> by helping you identify causes of operational issues and investigate failures.
>
> For more logging options, see
> [Logging by Deployment Model](https://docs.mulesoft.com/runtime-manager/deployment-strategies#logging).

#### Log Points

<table><colgroup><col></colgroup><tbody><tr><td><p><span><img src="https://docs.mulesoft.com/monitoring/_images/info.png" alt="info" width="15" height="15" title="This feature requires an Advanced or Titanium subscription."></span> Availability: <a href="#billing">Advanced and Titanium tiers only</a></p></td></tr></tbody></table>

Generate logs for Mule apps and APIs in real-time and without writing code.

See [Generating Real-Time Logs](https://docs.mulesoft.com/monitoring/log-points).

#### Raw Data Downloads

<table><colgroup><col></colgroup><tbody><tr><td><p><span><img src="https://docs.mulesoft.com/monitoring/_images/info.png" alt="info" width="15" height="15" title="This feature requires an Advanced or Titanium subscription."></span> Availability: <a href="#billing">Advanced and Titanium tiers only</a></p></td></tr></tbody></table>

Download warehoused (archived) log data for a Mule app, for example, to help investigate security,
compliance, or other issues that logs can reveal.

See [Downloading Archived Log Data](https://docs.mulesoft.com/monitoring/raw-data).

### Tools for Monitoring Integrations

<table><colgroup><col></colgroup><tbody><tr><td><p><span><img src="https://docs.mulesoft.com/monitoring/_images/info.png" alt="info" width="15" height="15" title="This feature requires an Advanced or Titanium subscription."></span> Availability: <a href="#billing">Advanced and Titanium tiers only</a></p></td></tr></tbody></table>

Use connectors that help deliver Anypoint Monitoring notifications to external systems, including
custom metrics connectors.

See [Using Connectors for External Notifications and Custom Metrics](https://docs.mulesoft.com/monitoring/tools).

### API Functional Monitoring

Monitor APIs and endpoints at scheduled intervals. Receive reports about whether tests pass or fail,
and view statistics about API and endpoint performance.

See [API Functional Monitoring](https://docs.mulesoft.com/api-functional-monitoring/afm-in-anypoint-platform).

## Data Storage and Retention

Data storage and retention limits are determined by your pricing plan. If your organization has the
Anypoint Integration Advanced package or a Titanium subscription to Anypoint Platform, this feature
provides a higher resource allocation.

- For the Anypoint Integration Starter package or the Gold and Platinum subscriptions:

  - Stores metric data in the same region as your control plane

- For the Anypoint Integration Advanced package or Titanium subscription:

  - Significantly increases the storage

  - Stores log and metric data in the same region as your control plane

For more information, see [Storage and Retention](https://docs.mulesoft.com/monitoring/am-faq#storage-and-retention).

See also, [Anypoint Platform Packages and Plans](#billing). For complete details about pricing,
contact your customer support representative.

## Anypoint Platform Packages and Plans

Feature availability in Anypoint Monitoring depends on the tier of your Anypoint Platform pricing
package or plan:

- [Anypoint Monitoring Features for Usage-Based Packages](#plans-usage-based) (Starter and Advanced
  tiers)

- [Anypoint Monitoring Features for Legacy Core-Based Plans](#plans-legacy) (Gold, Platinum, and
  Titanium tiers)

### Anypoint Monitoring Features for Usage-Based Packages

Anypoint Monitoring provides standard tooling for monitoring Mule app and API performance so that
you can more quickly identify and resolve issues.

- **Anypoint Integration Starter** package is available to all Anypoint Platform regions.

- **Anypoint Integration Advanced** package is available in the
  [US](https://anypoint.mulesoft.com/monitoring) and
  [EU](https://eu1.anypoint.mulesoft.com/monitoring) regions only at this time.

All organizations receive fundamental monitoring regardless of pricing model. However, organizations
that have the Anypoint Integration Advanced package receive greater storage, guaranteed resources,
and advanced capabilities that allow for greater control and flexibility. For more information, see
[Anypoint Platform pricing](https://www.mulesoft.com/anypoint-pricing).

If your organization changes its subscription model from the Anypoint Advanced Integration package
to the Anypoint Integration Starter package, ensure you have preserved your logs outside of Anypoint
Platform. Within an hour of changing pricing models, MuleSoft clears the storage that formerly kept
log data.

These features are available for Anypoint Platform customers who have usage-based plans:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Feature</th><th>Anypoint Integration Starter Package</th><th>Anypoint Integration Advanced Package</th></tr></thead><tbody><tr><td><div><div><p>Realtime <a href="https://docs.mulesoft.com/monitoring/telemetry-exporter">export of telemetry data</a> (audit logs and traces).</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-custom-metrics-connector">Custom metrics</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/alerts-hf">Alerts</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/dashboard-custom-config">Custom dashboards</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td colspan="3"><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-insights"><strong>Built-in Application Dashboards</strong></a></p></div></div></td></tr><tr><td><div><div><p>Out-of-the-box charts with metrics on individual Mule apps:</p></div><div><ul><li><p>Overview, Inbound, Outbound, Performance, Failures, JVM, and Infrastructure</p></li><li><p>For Anypoint Platform regions in Canada Cloud and Japan Cloud, use the Starter package feature, <a href="https://docs.mulesoft.com/monitoring/anypoint-insights">Anypoint Insights</a>.</p></li></ul></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Advanced metrics for <a href="https://docs.mulesoft.com/monitoring/anypoint-insights#built-in-charts-app">Inbound and Outbound charts</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-insights#built-in-charts-app">Flow charts</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-insights#built-in-charts-app">Connector charts</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="#visualizer-widget"><strong>Application Network</strong> tab</a> for Anypoint Visualizer app network integration data in Anypoint Monitoring</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/am-faq#data-retention-and-aggregation">Data retention</a> for more than 30 days</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td colspan="3"><div><div><p><a href="https://docs.mulesoft.com/monitoring/anypoint-insights"><strong>Built-in API Dashboards</strong></a></p></div></div></td></tr><tr><td><div><div><p>Out-of-the-box charts with metrics on individual APIs:</p></div><div><ul><li><p>Overview, Requests, Failures, Performance, and Client Application</p></li><li><p>For Anypoint Platform regions in Canada Cloud and Japan Cloud, use the Starter package feature, <a href="https://docs.mulesoft.com/monitoring/anypoint-insights">Anypoint Insights</a>.</p></li></ul></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/am-faq#data-retention-and-aggregation">Data retention</a> for more than 30 days</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td colspan="3"><div><div><p><strong>Log Management</strong></p></div></div></td></tr><tr><td><div><div><p>Distributed log management</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Log search</p></div></div></td><td><div><div><p>Yes (<a href="#single-app">single application only in Runtime Manager</a>)</p></div></div></td><td><div><div><p>Yes (cross-application)</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/log-points">Log points</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/raw-data">Raw log data downloads</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Log tailing</p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td colspan="3"><div><div><p><strong>Additional Anypoint Monitoring features</strong></p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/am-faq#access-api-analytics-metrics">Anypoint Monitoring Archive API</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/api-functional-monitoring/">API Functional Monitoring</a><br></p></div></div></td><td><div><div><p>Yes</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p><a href="https://docs.mulesoft.com/monitoring/reports">Reports</a></p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Enhanced Support</p></div></div></td><td><div><div><p>No</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr></tbody></table>

> [!NOTE] Anypoint Visualizer app network integration refers to features in the **Application
> Network** tab within Anypoint Monitoring. Outside of Anypoint Monitoring, the product Anypoint
> Visualizer is available to organizations in all core-based subscription tiers (Gold, Platinum,
> Titanium).

### Anypoint Monitoring Features for Legacy Core-Based Plans

Core-based subscriptions are based on vCore allotments instead of usage. All organizations receive
fundamental monitoring capabilities with their subscriptions. However, customers subscribing at the
Titanium tier receive greater storage, guaranteed resources, and advanced capabilities that allow
for greater control and flexibility.

If your organization changes its subscription model from a Titanium to a Gold or Platinum
subscription, ensure you have preserved your logs outside of Anypoint Platform. Within an hour of
changing subscription models, MuleSoft clears the storage that formerly kept log data.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Feature</th><th>Gold and Platinum Subscription Features</th><th>Platinum Subscription for Mulesoft Government Cloud Features</th><th>Titanium Subscription Features</th></tr></thead><tbody><tr><td><p>Dedicated infrastructure for data processing and storage</p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/telemetry-exporter">Telemetry Exporter</a> for audit logs and traces</p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/anypoint-custom-metrics-connector">Custom metrics</a></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/am-faq#storage-and-retention">Data retention</a> for more than 30 days</p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><a href="https://docs.mulesoft.com/monitoring/dashboard-custom-config">Custom Dashboards</a></p></td></tr><tr><td><p>Basic mode settings for charts (graphs, singlestats, tables)</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Advanced mode settings for charts (graphs, singlestats, tables)</p></td><td><p>Yes, with limited functionality</p></td><td><p>Yes, with limited functionality</p></td><td><p>Yes</p></td></tr><tr><td><p>Advanced mode with additional features</p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Alerts</strong></p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/alerts-hf">Basic alerts</a> for apps, servers, and APIs</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes, with <a href="https://docs.mulesoft.com/monitoring/am-faq#alert-limits">higher limits</a></p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/dashboard-custom-config#alerts-custom-dashboards">Alerts for Custom Dashboards</a></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Log Management</strong></p></td></tr><tr><td><p>Log search</p></td><td><p>Yes (<a href="#single-app">single application only in Runtime Manager</a>)</p></td><td><p>No</p></td><td><p>Yes (cross-application)</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/log-points">Log points</a></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/raw-data">Raw data</a></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p>Log Tailing</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td colspan="4"><p><strong>Additional Anypoint Monitoring features</strong></p></td></tr><tr><td><p><a href="#archive-api">Anypoint Monitoring Archive API</a></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="#functional-monitoring">API Functional Monitoring</a></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>Yes</p></td></tr><tr><td><p><a href="https://docs.mulesoft.com/monitoring/reports">Reports</a></p></td><td><p>No</p></td><td><p>No</p></td><td><p>Yes</p></td></tr></tbody></table>

## Anypoint Monitoring Archive API

<table><colgroup><col></colgroup><tbody><tr><td><p><strong>Feature available in <a href="#billing">Advanced usage and Titanium subscription tiers</a></strong></p></td></tr></tbody></table>

You can access API analytics metrics data directly via the Anypoint Monitoring Archive API. Use this
API to navigate and discover your API metrics data using a directory hierarchy.

The Anypoint Monitoring Archive API enables you to download files that contain
[JSON objects](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-monitoring-archive-api/minor/1.0/pages/Metric%20Data/)
that represent one or more metric events. You can write an application to navigate the data
collected by the API and integrate it into your own system.

You can also enable non-aggregated API events by setting this property:
`anypoint.platform.config.analytics.agent.api_raw_metrics.enabled=true`. These events contain more
detailed information about each API invocation, and you can access them with the Anypoint Monitoring
Archive API under the `raw` file type.

For more information about this API, see
[Anypoint Monitoring Archive API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/anypoint-monitoring-archive-api/minor/1.0/pages/home/)
in Anypoint Exchange.

## Use Cases

The following use cases provide examples of how you can use Anypoint Monitoring.

- Understand performance-related KPIs  
  DevOps engineer Gary maintains a series of APIs related to a transaction processing system.
  Because the TPS requires swift response, Gary uses API response-time dashboards and alerts to send
  an email when a bottleneck occurs. After gathering some data, Gary can then size his apps.

- Plan resource allocation across the app network

  IT specialist Peyton uses API Visualizer to view their app network. For CloudHub and Anypoint
  Runtime Fabric apps, Peyton sees CPU and memory utilization and idle capacity using integrated
  Anypoint Monitoring.

- Pinpoint root causes of issues  
  Support team member Darius receives a call that the system is running slowly. He examines
  dashboards and checks response times, failed requests, and so on. He identifies that the backend
  is not scaling for the number of requests; he can add capacity for Mule apps, or he can throttle
  requests for other backend issues.

- Measure API trends  
  Architect Kara monitors several APIs using dashboards, and she reports API call trends to
  leadership. She creates a dashboard that shows her top 10 API’s trends per month so she can easily
  identify APIs that have high volumes of calls or issues.

- Assess the stability of APIs  
  Operations administrator Vic can periodically assess the error rate and success rate of key APIs
  using aggregated views and computations in Anypoint Monitoring. Based on their observations, Vic
  can stabilize or redesign apps that perform poorly.

- Analyze logs  
  Support engineer Carole searches through Anypoint Monitoring logs and notices some apps frequently
  have errors. She uses this data to create dashboards for areas that have frequent issues, and she
  creates a plan to improve end processes based on the types of errors identified in the logs.

- Visualize regional or project-based consumption  
  Business owner Devon has apps across different runtime planes. He has aggregated dashboards of the
  regional or project-specific apps, and he can easily determine what is consuming the most
  resources and evangelize accordingly.
