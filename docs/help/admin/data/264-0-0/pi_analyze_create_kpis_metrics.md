---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c88d4d60393b92490bc993a7fc1356fa99f9b96b455147e28732074080c72d97
title: Create KPIs and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_create_kpis_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7809ed9295ac23b5f2bbfee6572cf7c10f73ae4acc4d303eceb318a5814e52b1
description: Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.
products:
  - Data 360
release: "264"
---
# Create KPIs and Metrics

Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

A metric is a named calculation applied to your event log data, such as the number of unique resources per case or the average case duration. A KPI pairs a value with a target and reports whether your process meets, approaches, or breaches that target. You define both in the KPIs & Metrics Center and show them in dashboards.

A metric has three parts.

Name

The label for the metric. A description is optional.

Population

The cases the metric is calculated on. Use the entire log, or apply a filter to calculate the metric on a subset of cases.

Formula

The calculation that produces the metric value. You build the formula from blocks that combine event log attributes, predefined metrics, and values with mathematical operators.

A KPI has four parts.

Name

The label for the KPI. A description is optional.

Population

The subset of cases the KPI applies to. Use the entire log, or apply a filter to restrict the KPI to a specific group of cases.

Condition

The rule the KPI evaluates. A case-level condition counts the number or percentage of cases that meet filter criteria—use it to measure how individual cases perform, such as the number of claims completed in under 3 weeks. A process-level condition compares a custom metric across the whole process—use it to measure overall performance, such as average processing time, where a case-level condition falls short. For a process-level KPI, the metric value becomes the KPI value that's checked against the target.

Target

The goal that the KPI value is measured against. A KPI value that breaches the target signals a service-level agreement (SLA) violation.

You define a target with one or more thresholds—the boundary values that you compare the KPI value against. A target is one of four types.

Basic

A single threshold that the KPI value is compared against with one operator, such as greater than or less than. The KPI is met when the value satisfies the operator and breached when it doesn't. For example, with a target of greater than 360 cases, a value of 365 cases meets the target, but a value of 359 cases breaches it. Use a basic target when a single boundary value defines success.

Range with min/max

A lower bound and an upper bound. The KPI is met only when the value falls within the range, such as 80% to 100%. A range checks both bounds, so unlike a basic target, it flags values that are too high as well as too low. Use a range when acceptable performance has both a minimum and a maximum.

Mean + tolerance

A mean value and a tolerance percentage of that mean, which together form a range from the mean minus the tolerance to the mean plus the tolerance. For example, a mean of 90% with a tolerance of 5% defines the range 85.5% to 94.5%. A smaller tolerance narrows the range and enforces a tighter target. Use mean + tolerance when acceptable performance is a band around a central value.

Custom

Up to four ranges, each with its own color, for more complex upper and lower bounds than a single pass-or-fail target. For example, a KPI can appear red below 80%, amber from 80% to 90%, and green above 90%. Use a custom target when a KPI has more than two performance bands.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note To show a metric or KPI in a dashboard, create the dashboard on the same event log that the metric or KPI is defined on.

![Build a Metric from a Formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Build a Metric from a Formula

Suppose that you want to track how many cases each resource handles. Build a metric named Cases per resource with a formula that divides the number of cases by the number of unique resources. In the formula, combine a Metric block for the predefined number of cases with an Attribute block set to **Resource** and its **Total unique values** aggregation, and join them with the division (÷) operator. The metric value is the average number of cases per resource, which you can show in a dashboard or reference in a KPI.

![The New metric window for the Claims\_Management log. The metric is named Cases per resource, and the formula divides the Cases metric block by the Resource attribute block, which is set to Total unique values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/metric_formula_cases_per_resource.png)

![Set a Process-Level KPI Target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Set a Process-Level KPI Target

Suppose you want to track how evenly work is distributed across your team. First, build a metric named Cases per resource that divides the number of cases by the number of unique resources. Then create a process-level KPI on that metric. Set a Basic target of 50 with the greater-than operator. When the Cases per resource value stays at or below 50, the KPI value appears in green. When the value rises above 50, the KPI value appears in red so that you can rebalance the workload.

![The New KPI window for the Claims\_Management log. The Cases per resource KPI uses a process-level condition with a Basic target of less than or equal to 50. A preview shows a KPI value of 22.52 and the message KPI target met.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/kpi_process_level_target.png)

![Set a Case-Level KPI Target](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Set a Case-Level KPI Target

Suppose that you want to track how quickly your team resolves claims. Create a case-level KPI named Claims resolved on time on the claim management log. In the **KPI condition** dropdown menu, select **Case duration less or equal to** and enter 21 **Days**, so the KPI value is the percentage of claims resolved within 3 weeks. Set a Basic target with the greater-than-or-equal-to operator and enter 90%, and select **Show as percentage**. When at least 90% of claims meet the condition, the KPI value appears in green. When fewer meet it, the KPI value appears in red.

![The New KPI window for the Claims\_Management log. The Claims resolved on time KPI uses a case-level condition of case duration less than or equal to 21 days, with a Basic target of at least 90%. A preview shows a KPI value of 84.87% and the message KPI target missed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/kpi_claims_resolved_target.png)

- **[Create a Metric](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_metric.htm&release=264.0.0&type=5)**  
    Measure a specific aspect of process performance, such as the average case duration or the number of unique resources per case. Build the metric from a formula, and then reference it in a KPI or show it in a dashboard.
- **[Create a KPI](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpi.htm&release=264.0.0&type=5)**  
    Track whether your process meets, approaches, or breaches a performance target. Add the KPI to a dashboard to monitor it over time, and use root cause analysis to investigate breaches.

#### See Also

- [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.")