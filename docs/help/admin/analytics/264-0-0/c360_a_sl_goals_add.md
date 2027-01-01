---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b632ff0eff50070add3d3d9aa668fe6f0c9212d9872cd50f4a088341d5bc72b
title: Create a Goal in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_goals_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_goals_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69de6549aa1b4c8184ed2282af85099b0a84555632715700f4c6568d304f9394
description: Help business users monitor their metrics against specific targets by creating one or more goals in Tableau Semantics. Adding goals is an optional final step when creating or editing a submetric.
products:
  - Data 360
release: "264"
---
# Create a Goal in Data 360

Help business users monitor their metrics against specific targets by creating one or more goals in Tableau Semantics. Adding goals is an optional final step when creating or editing a submetric.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17612e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17612e63 ">To add a goal to a submetric:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17612e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select the option to [add or edit a submetric](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_filter_apply.htm&release=264.0.0&type=5 "Use submetrics to provide additional granularity and track more detailed performance indicators. A submetric breaks down the main metric into more specific, actionable data points.") in the Metrics tab. This lets you configure settings, including goals, for the chosen submetric. **New Goal** is the last step in the submetric’s Steps pane..
2. In the Set Goal pane, provide these parameters, and then click **Next**.
    
     
    | **Field** | **Description** |
    | --- | --- |
    | **Time Range** | Enter the period during which the goal is to be achieved. You can select a period from the list or specify both a **Start Date** and an **End Date**. |
    | **Goal Name** | Provide a clear name for the goal. This label is shown next to the goal when the condition is met and is used as a status. For example, use “Complete”. |
    | **Operator** | Select the operator that determines how the current metric value is compared to the goal value. |
    | **Value** | Enter the target numeric value for the goal. Enter the value in a format consistent with the metric's measure format. |
    | **Choose Color** | Select a color associated with the goal. This color is intended for use as the background color for the status label associated with the goal. This step is optional. |
3. The right pane shows a preview of the goal you’re creating.
4. To add thresholds, select a color, enter the threshold’s label, choose an operator, and enter a value. You can enter positive numbers, negative numbers, or 0 as values. Add up to five thresholds by clicking **Add Threshold**.
5. Click **Save**.
    
    To add more goals, repeat the process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note A submetric can’t have two different goals defined with the same start and end date.