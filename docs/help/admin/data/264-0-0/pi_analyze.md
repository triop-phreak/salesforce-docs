---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 284ebda3c6e8500b66fcd7c89d2b2e6dcc898870c1f3f552328948c66d505bab
title: Analyze and Optimize Your Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7408f58cb5b131e0bc723834a2159658c4436978a77f80d8ef6e1da509632172
description: After you've visualized your process in Process discoverer, the next step is to understand why it performs the way it does and what you can do to improve it. Apromore provides tools to define and manage KPIs (Key Performance Indicators) and metrics, identify root causes of performance issues, and run simulations to predict the impact of process changes before implementing them. Drive these analyses by hand or in plain language with Agentforce.
products:
  - Data 360
release: "264"
---
# Analyze and Optimize Your Process

After you've visualized your process in Process discoverer, the next step is to understand why it performs the way it does and what you can do to improve it. Apromore provides tools to define and manage KPIs (Key Performance Indicators) and metrics, identify root causes of performance issues, and run simulations to predict the impact of process changes before implementing them. Drive these analyses by hand or in plain language with Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

A metric is a named calculation over your event log data, such as average case duration or the number of unique resources per case. A KPI pairs a metric value with a target threshold and tracks whether your process is meeting, approaching, or breaching that threshold. A threshold is the target value that the KPI is measured against: Apromore compares the KPI value to the threshold by using an operator, such as greater than or less than, and shows a color-coded result. A KPI value that meets the threshold shows green; a KPI value that breaches the threshold shows red and signals a service level agreement (SLA) violation. You can set a threshold as a number or a percentage. After you define KPIs and metrics, you manage them from the KPIs & Metrics Center: subscribe to breach notifications, reuse a configuration across logs by downloading and uploading it, and delete the ones you no longer need.

When a KPI shows a threshold alert, root cause analysis ranks the case attributes most strongly associated with poor performance so you can focus your investigation. With simulations, you can model a proposed fix against a Business Process Model and Notation (BPMN) process model and compare projected outcomes before you commit to any change.

You can also analyze KPIs, run root cause analysis, and test what-if scenarios in plain language by asking Agentforce instead of building each analysis by hand.

- **[Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5)**  
    Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.
- **[Manage KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_manage_kpis_metrics.htm&release=264.0.0&type=5)**  
    From the KPIs & Metrics tab, manage the KPIs and metrics you've created. Subscribe to a KPI to get notified when it breaches its target, and download and upload configuration files to reuse KPIs and metrics across logs without rebuilding them from scratch. Delete the ones you no longer need.
- **[Root Cause Analysis](https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause.htm&release=264.0.0&type=5)**  
    When a KPI target isn't met, root cause analysis identifies the conditions under which the risk of a KPI violation is higher or lower, and reports each condition as a finding with statistics that quantify its impact.
- **[Simulation](https://help.salesforce.com/s/articleView?id=data.pi_analyze_simulation.htm&release=264.0.0&type=5)**  
    A simulation is a virtual test run of your process that shows how a change—such as adding resources or automating a task—affects case duration, waiting time, and cost. To find the best improvement, try alternative versions of your process side by side, called what-if scenarios, and compare the results before you apply a change to your real process.