---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 129c84ac139caf2919a5193b4e040501cd674566d5b46bedc1ae70034620e145
title: Analyze KPIs and Run Root Cause Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_optimization_agent_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_optimization_agent_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034212c321ce233fd3dd098719d4cbd72f1bb16d1c8a401874283d702087015a
description: Use the process optimization agent to list KPIs on your event log, evaluate whether targets are met, and run root cause analysis on underperforming KPIs.
products:
  - Data 360
release: "264"
---
# Analyze KPIs and Run Root Cause Analysis

Use the process optimization agent to list KPIs on your event log, evaluate whether targets are met, and run root cause analysis on underperforming KPIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14579e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14579e55 ">To analyze KPIs and run root cause analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14579e55 "><span>Apromore</span> Analyst OR <span>Apromore</span> Viewer permission set (with <strong class="uicontrol">Use Agentforce</strong> enabled)</td>

          </tr>
        </tbody>
      </table>

1. In Process discoverer, open your event log.
2. In the toolbar, click the **Agentforce** icon.
    
    The chat panel opens.
3. To ask about the KPIs on your log, enter your question in plain language.
    
    For example, enter `List all the KPIs within this process`. The agent lists the KPIs linked to the log and shows whether each target is met.
4. To compare KPI performance across subsets, ask about an attribute or timeframe, such as country or quarter.
    
    The agent filters the log and evaluates the performance.
5. To run root cause analysis, ask about a KPI that isn't meeting its target.
    
    For example, enter `Perform root cause analysis for the Maverick KPI`. The agent returns the attributes most strongly associated with cases that miss the target.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)

Tip If you specify a timeframe, the agent filters the log to that period before analyzing.