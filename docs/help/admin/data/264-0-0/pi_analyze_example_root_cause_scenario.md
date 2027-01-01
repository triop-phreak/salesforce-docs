---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b75206d7d407a818653de3ff3bd015c5c0a5436e7b9f57763b4ce431629286a
title: "Example: Find the Root Cause of a KPI Threshold Alert"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_example_root_cause_scenario.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_root_cause_scenario.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ada5285a843de6036abd298adab7d7a88867324566bfb902ffb2c04f14743dbb
description: Walk through a complete root cause analysis scenario—from identifying a KPI threshold alert to pinpointing the attribute values driving poor performance.
products:
  - Data 360
release: "264"
---
# Example: Find the Root Cause of a KPI Threshold Alert

Walk through a complete root cause analysis scenario—from identifying a KPI threshold alert to pinpointing the attribute values driving poor performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9936e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9936e55 ">To perform root cause analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9936e55 ">View KPIs</td>

          </tr>
        </tbody>
      </table>

Your event log has a KPI that's in an alert or approaching state. See [Create KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_analyze_create_kpis_metrics.htm&release=264.0.0&type=5 "Build metrics to calculate values from your event log data, and create KPIs that measure those values against a target. You define both in the KPIs & Metrics Center and show them in dashboards to monitor process performance.").

This example shows how to use root cause analysis to investigate a threshold alert on a case duration KPI. The scenario uses an invoice-handling process with a KPI target for at least 95% of cases to complete in under 12 days. The event log has 2,000 cases, and the KPI is in an alert state. The goal is to identify which attributes—such as invoice amount, region, or channel—are most strongly associated with the slow cases.

1. Confirm that the KPI shows a threshold alert.
    1. In the Apromore Portal, select your event log and click the **KPI** icon.
    2. Review the KPI status. A red indicator confirms that the target is exceeded.
2. To run root cause analysis, right-click the KPI, select **Investigate**, and then select **All attributes & stats**.
    
    The Root cause analyser opens and lists the conditions correlated with cases that exceed the KPI threshold as cards, sorted by violation rate from highest to lowest.
3. Review the top card and note its condition and statistics.
    
    The top card reports the condition invoice amount of 50,000 or more, with these statistics.
    
    - **Sub-population**: 500 cases, or 25% of the KPI population, fulfill the condition.
    - **Violation rate**: 7% of those 500 cases miss the 12-day target, against an inverse violation rate of 3% for the other cases.
    - **Risk increase**: 4 percentage points, so a high-invoice case is more likely to miss the target. Because the risk increase is positive, the finding is negative—the condition raises the violation rate and is a prime candidate for investigation.
4. To narrow the 40 findings to the conditions with both broad reach and high impact, raise the sub-population filter to 20%, and then add a risk increase filter with a minimum of 3 percentage points.
    
    The Root cause analyser keeps only the conditions that affect at least 400 cases and raise the violation rate by at least 3 percentage points. The high-invoice finding, at 25% and 4 percentage points, stays in the results, so you can focus your improvement effort on the attribute values that drive the slow cases.

After identifying the root cause, use simulation to model a proposed fix and predict its impact. See [Set Up a Simulation Scenario](https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5 "Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.").