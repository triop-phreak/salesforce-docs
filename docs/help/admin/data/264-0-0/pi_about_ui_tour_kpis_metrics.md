---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c43f4d4434bdb4610104b19fd3ccd9c2faa5f107ba02bad4b4e9076b9aab660d
title: KPIs and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_ui_tour_kpis_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_kpis_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 437a619cef938de12ad73cfc9cef5978be0511091e23497be2415c4e1efafc97
description: The KPIs & Metrics tab is where you define, manage, and monitor the performance targets for your business processes.
products:
  - Data 360
release: "264"
---
# KPIs and Metrics

The KPIs & Metrics tab is where you define, manage, and monitor the performance targets for your business processes.

## KPIs & Metrics Layout

The KPIs & Metrics page lists all KPIs and metrics defined for all event logs. Each row shows the name, log type, current value, and color-coded status of the item.

![KPIs and Metrics showing the KPIs and metrics for the event logs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/kpi.png)

- **Add new**—creates a KPI or metric. Select **KPI** or **Metric**, select the event log, then define the name, population, condition, and target.
- **KPI or metric row**—double-click to view or edit. Right-click for more actions, or use the contextual toolbar.

When you select a KPI or metric, a contextual toolbar shows the available actions: share, pin to the top, notifications, edit, investigate (root cause analysis), and delete.

## KPIs

A KPI combines a metric with a target threshold to measure whether your process is performing as expected. When you define a KPI, you specify what good performance looks like. The KPI Center then tracks whether the process is meeting, approaching, or exceeding that threshold.

You can define KPIs at two levels.

- **Case-level KPI**—evaluates each individual case against the target. For example, flag every case where the duration exceeds four weeks.
- **Process-level KPI**—evaluates the process as a whole against the target. For example, flag the process when more than 10% of cases exceed four weeks.

## Creating a KPI

To create a KPI, select **Add new** > **KPI** in **KPIs & Metrics**, then select the event log.

![The KPI edit page shows the KPI values for the KPI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/edit_kpi.png)

The KPI editor has these fields.

- **KPI name**—a unique name for the KPI.
- **Description**—an optional description.
- **KPI population**—the subset of the log the KPI evaluates. Select **Entire log** or **Filter** to scope the KPI to a subset of cases.
- **KPI condition**—the SLA rule the KPI checks.
    - **Case-level**—set directly with an operator and value.
    - **Filter**—define a more complex condition by using the Filter field.
    - **Process-level**—select an existing custom metric, or create one, to evaluate the process as a whole rather than individual cases.
- **KPI target**—the threshold that determines the KPI status. Select one of four types.
    - **Basic**—a single threshold with an operator—less than, greater than, equal to, and so on. The KPI turns green when the value meets the threshold, red when it doesn't.
    - **Range with min/max**—lower and upper bounds. The KPI is green when the value falls within the range.
    - **Mean + tolerance**—a mean value with a percentage tolerance. The KPI is green when the value falls within the calculated range.
    - **Custom**—multiple thresholds with individual color codes for fine-grained monitoring.

## KPI Colors

Color coding indicates the performance status of each KPI.

- **Green**—the KPI meets its target.
- **Amber**—the KPI is approaching the threshold.
- **Red**—the KPI exceeds its target threshold.

## KPI Threshold Notifications

Configure notifications to alert you when a KPI exceeds its target threshold. Notifications arrive in-app via the Notification Center, by email, or both. You configure notifications per KPI. You can turn them on or off at any time.

## Root Cause Analysis

When a KPI exceeds its target threshold, root cause analysis identifies which process attributes are most strongly associated with the violation. It analyzes your event log and ranks attributes—such as region, channel, or resource—by their correlation with cases that fail the KPI. See [Perform Root Cause Analysis](https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause_analysis.htm&release=264.0.0&type=5 "Identify which attributes in your process are most strongly associated with KPI violations so you can target improvements where they'll have the most impact.").

Results show three key metrics for each attribute value.

- **Violation rate**—the percentage of cases that exceed the KPI threshold when the condition is true. For example, 66.7% of cases that include a specific resource exceed the KPI threshold.
- **Risk ratio**—how many times more likely a case is to exceed the threshold compared to cases where the condition is false. A risk ratio of 5.61 means that cases with that condition are 5.61 times more likely to violate the KPI. Rank results by risk ratio to identify the most impactful attributes.
- **Sub-population**—the number of cases in the KPI population where the condition is true. Use this count to assess whether the finding applies to a meaningful number of cases.

## Metrics

A metric is a named calculation applied to your event log data. Metrics give you a reusable way to define and track specific measurements. Examples include the average case duration for a specific region, or the total cost of reworked activities.

Metrics support these types:

- **Log statistics**—overall counts, such as number of cases, activity instances, or case variants.
- **Case metrics**—performance measurements per case, such as case duration, processing time, waiting time, case cost, or case utilization. Processing time is the time that you spend actively working on a case. Waiting time is the time that a case spends idle between activities.
- **Event attribute metrics**—frequency, duration, rework, or cost broken down by a specific event attribute, such as activity or resource.
- **Case attribute metrics**—frequency or unique value counts broken down by a specific case attribute, such as region or product type.
- **Handover metrics**—frequency and duration of transfers between consecutive activities, resources, or roles.

After you define a metric, it appears in the KPIs & Metrics. You can add it to dashboards as a tile or chart.

## Creating a Metric

To create a metric, select **Add new** > **Metric** in the KPIs & Metrics, then select the event log.

![New metric dialog for the Claims\_Management log.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/metric_formula_cases_per_resource.png)

The new metric window has these fields.

- **Metric name**—a unique name for the metric.
- **Description**—an optional description.
- **Metric population**—the subset of the log the metric applies to. Select **Entire log** or **Filter** to scope the metric to a filtered subset.
- **Blocks**—drag blocks to define the metric calculation.
    - **Attribute block**—uses an event log attribute, such as activity, resource, or end time.
    - **Metric block**—uses a predefined metric, such as number of cases or waiting time.
    - **Value block**—enters a numeric constant.
    - **Operator block**—combines blocks with +, -, ×, or ÷.
    - **Variable block**—defines a reusable sub-metric to simplify complex formulas.

## KPIs and Metrics in Dashboards

After you define KPIs and metrics, you can add them to dashboards from the **Widget** tab. You can access them from the submenus under **Tile**, **Chart**, or **Table** widget options.

- **Tile**—shows a single metric or KPI value with its color-coded status.
- **Chart**—plots a metric over time as a performance trend, or by attribute value as a case attribute chart.
- **Table**—displays cases, case variants, case attributes, event attributes, or first-touch statistics in tabular form.

KPIs and metrics defined in the KPIs & Metrics page are available as data sources when building widgets in new dashboards. See [Dashboards](https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_dashboards.htm&release=264.0.0&type=5 "Dashboards give you a real-time view of your process performance. Use them to monitor KPIs, track trends over time, compare process variants, and share insights with your team.").