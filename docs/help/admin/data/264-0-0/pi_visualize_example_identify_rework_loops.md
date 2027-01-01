---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2443cff8a96626c746c16cca73716fd7c79577a50f70396106bb28103d5a4e5d
title: Identify Rework Loops
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_example_identify_rework_loops.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_example_identify_rework_loops.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a24161e7556d345099f6ad33900ca6ae5938cf626dc42dc04d0849fcfa08429b
description: Use rework metrics and filters in Process discoverer to find activities that repeat within cases, indicating errors or inefficiencies in your process.
products:
  - Data 360
release: "264"
---
# Identify Rework Loops

Use rework metrics and filters in Process discoverer to find activities that repeat within cases, indicating errors or inefficiencies in your process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18469e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18469e55 ">To identify rework loops:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18469e55 ">Filter logs</td>

          </tr>
        </tbody>
      </table>

Rework occurs when an activity repeats within a single case after its first completion. Rework loops increase case duration and cost, and often indicate underlying quality or compliance issues. Apromore provides dedicated rework metrics and filters to help you identify and quantify rework in your process.

In the Business Process Model and Notation (BPMN) model view, rework loops appear as exclusive gateways (XOR) with a back-arc that returns to an earlier activity. When a process shows more activity instances than cases, rework is a likely cause—some activities ran multiple times in those cases.

1. Open your event log in **Process discoverer**.
2. Switch to the BPMN model view to locate rework loops visually.
    1. In the **View** section, turn on **BPMN Model**.
        
        XOR gateways with arcs that return to earlier activities identify rework loops. Each loop shows that an activity repeats when the process doesn't meet certain conditions.
3. Switch the overlay to show rework metrics.
    1. In the **Overlay** section, select **Frequency**.
    2. From the aggregation dropdown list, select **Total Rework**.
        
        Each node now shows the total number of repeat executions of the activity across all cases. Activities with high rework counts stand out immediately.
4. Switch to the total rework duration view to quantify the time cost of rework.
    1. In the **Overlay** section, select **Duration**.
    2. Click the metric dropdown list and select **Total rework**.
        
        Each node shows the total time the activity spent in rework across the log, and each arc shows the total waiting time accumulated between reworked executions.
5. Apply a rework filter to isolate cases that contain rework.
    1. Click the **Filter** icon in the toolbar.
    2. Select **Rework**.
    3. Select the activity that you want to investigate and set the minimum number of repetitions to retain.
    4. Click **OK**.
        
        The process map updates to show only cases where the selected activity repeated. You can now see the full flow of those cases and identify what triggers the repeat execution.
6. Compare the reworked cases against the full log to quantify the impact.
    1. Note the case count and average duration shown for the filtered view.
    2. Remove the filter and compare against the overall case count and duration to understand what proportion of your cases involve rework and how much extra time it adds.