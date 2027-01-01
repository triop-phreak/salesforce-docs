---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eaa685591ba43ef7c477bdb6ef91299e7a237b098762fea774d1e9e3da04a67
title: Filter an Event Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_filter_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_filter_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38047f401a79cd3a429ed0ccdbaaec5dee8600d0c728bf11448881c8aa871651
description: Narrow your analysis to a subset of cases or events by applying filter criteria in the Filter Log window.
products:
  - Data 360
release: "264"
---
# Filter an Event Log

Narrow your analysis to a subset of cases or events by applying filter criteria in the Filter Log window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25836e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25836e55 ">To filter an event log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25836e55 ">Filter logs</td>

          </tr>
        </tbody>
      </table>

Filters focus a process map on the cases or events that matter to your analysis. Each criterion either retains the matches or removes them, so that you build the exact subset you want. You can stack several criteria and control how they combine.

Filter criteria fall into two families. Case filters act on whole cases. Event filters act on individual events within a case.

1. In the Process discoverer toolbar, click **Filter**.
    
    The Filter Log window opens.
2. Select a case filter to act on whole cases.
    
    - **Attribute**—retains or removes cases by the value of a primary or secondary attribute. Numeric attributes support a range.
    - **Case Variant**—filters by variant rank, such as the 50 most common variants.
    - **Case ID**—selects specific cases by identifier. Case IDs sort alphabetically as strings, even when they're numbers.
    - **Timeframe**—filters cases contained in, active in, starting in, or ending in a period. Supports predefined and relative timeframes.
    - **Performance**—filters by a metric such as case duration, case length, processing time, waiting time, or case utilization.
    - **Path**—filters cases that follow or don't follow a sequence of activities.
    - **Rework**—filters cases that repeat an activity as a self-loop, a short loop, or an indirect loop.
    - **Blocks**—combines attributes and metrics into multi-condition logic with **AND** and **OR** operators.
3. Select an event filter to act on individual events.
    
    - **Attribute**—retains or removes events by an event attribute.
    - **Timeframe**—filters events within a period.
    - **Frequency**—filters events by how often an activity or attribute occurs.
    - **Performance**—filters events by duration or cost.
    - **Path**—filters events that directly follow or directly precede a reference activity or attribute.
    - **Between**—filters events that fall between a source and target activity or attribute.
4. For each criterion, set whether to retain or remove the cases or events that match.
5. Click **OK**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
    
    Tip Apply several filters to progressively narrow your analysis. To remove the last filter without clearing them all, click **Undo** in the toolbar.
    
    The process map updates to show only the cases that match your filter.

![Relative Filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Relative Filters

A relative filter reports the percentage of cases in a population that meet a set of criteria. A dividing line separates the population criteria above from the relative criteria below.

1. Define the population with an initial criterion, such as country equals Australia.
2. Select the filter and click **Reset counter**.
3. Add relative conditions below the dividing line, such as case duration greater than five days.

Tiles and gauges then show how many cases meet the relative criteria. To reset, click **Clear counters**.

To reapply a filter later or share it across logs, save it. See [Save and Reuse Filters](https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_filters.htm&release=264.0.0&type=5 "Save a filter to reapply it later, manage the criteria in a filter, and reuse a filter as a template across event logs.").