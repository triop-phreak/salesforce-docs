---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad3740205af277e794f4b7f342e263684ae29307efa40c82132825fd31aebbe7
title: Perform Root Cause Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_root_cause_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d98ffdc9db31e0e5b4f7f19d6f078279c5ec5401ae62488808cc1d42aa818de
description: Identify which attributes in your process are most strongly associated with KPI violations so you can target improvements where they'll have the most impact.
products:
  - Data 360
release: "264"
---
# Perform Root Cause Analysis

Identify which attributes in your process are most strongly associated with KPI violations so you can target improvements where they'll have the most impact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7894e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7894e55 ">To perform root cause analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7894e55 ">View KPIs</td>

          </tr>
        </tbody>
      </table>

Your event log has at least one KPI. See [KPIs and Metrics](https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_kpis_metrics.htm&release=264.0.0&type=5 "The KPIs & Metrics tab is where you define, manage, and monitor the performance targets for your business processes.").

When a KPI target isn't met, root cause analysis identifies the conditions under which the risk of a KPI violation is higher or lower. Each finding is a card that describes a condition and reports statistics—such as risk increase and risk ratio—that quantify its impact. For an explanation of findings and their statistics, see [Root Cause Analysis](https://help.salesforce.com/s/articleView?id=data.pi_analyze_root_cause.htm&release=264.0.0&type=5 "When a KPI target isn't met, root cause analysis identifies the conditions under which the risk of a KPI violation is higher or lower, and reports each condition as a finding with statistics that quantify its impact.").

1. Go to **KPIs & Metrics** and right-click the KPI that you want to analyze.
    
    You can run root cause analysis only on a case-level KPI, and only when some cases meet the KPI and some cases violate it. Investigate is unavailable for a process-level KPI, or when every case passes or every case fails.
2. Select **Investigate**, and then choose how to run the analysis.
    
    - To analyze across all attributes and statistics, select **All attributes & stats**.
    - To choose which attributes and statistics to analyze first, select **Custom**. Select any combination of these options, and then click **Select**.
        - **Case attributes**—how the value of a log attribute affects the KPI.
        - **Activity frequency**—how the frequency of a specific activity affects the KPI.
        - **Resource frequency**—If a log has resource column, you can view how the frequency of a specific resource affects the KPI.
        - **Case start date**—how the timing of the case start affects the KPI.
        - **Case end date**—how the timing of the case end affects the KPI.
        - **Longest activity**—how the occurrence of the longest activity affects the KPI.
    
    The Root cause analyser opens and lists the findings as cards. By default, two filters are applied: the findings are limited to a risk impact of risk increase (the conditions that raise the violation rate) and to sub-populations of at least 10%. The findings are sorted by violation rate from highest to lowest.
3. Review the findings to see which conditions are most associated with KPI violations.
    
    Each card describes a condition—for example, a particular region, resource, or combination of attributes—and reports its risk ratio, risk increase, sub-population, and sub-population percentage. The violation rate and inverse violation rate appear in the card's description.
4. **Optional:** Click **Sort by**, select a statistic, and then select ascending or descending order.
    
    Available sort statistics are violation rate, sub-population, and risk ratio.
5. **Optional:** Filter the findings to focus on the conditions that you care about.
    
    Available filters are risk impact, sub-population, attributes and stats, violation rate, inverse violation rate, risk increase, and risk ratio.
    
    - To change a filter, click the filter, enter a new value—for example, 20%—and click **Apply**.
    - To filter the sub-population by the number of cases instead of a percentage, click the percentage sign, and then click **Apply**. The other filters are fixed to a percentage.
    - To add a filter, click **Add filters** and select a statistic.
    - To remove a single filter condition, click **X** next to the condition.
    - To remove all filters, click **Clear**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note Filters aren't saved. They reset when you close the Root cause analyser window.

After identifying the root cause, use simulations to model process changes and predict whether they'll resolve the issue before implementing them. See [Set Up a Simulation Scenario](https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5 "Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.").