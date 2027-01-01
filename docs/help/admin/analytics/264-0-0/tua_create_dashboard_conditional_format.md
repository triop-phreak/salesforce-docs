---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 949abd448f8580e85b6caccf9fbeb86fef46643042eac1f2ba74a2cfe22bcd92
title: Apply Conditional Formatting to Visualize Dashboard Data Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_conditional_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_conditional_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d25c316e8722e71fccda25bf35f50ba6c8c96123cb2b5938ce633af0c2e4f5
description: Improve your data visualization by adding conditional formatting to Tableau Next dashboards. Create custom rules to automatically highlight important data, making it easier to analyze and interpret key performance metrics. By applying custom text formatting, you can quickly identify areas of success or those needing attention, which helps you make more informed decisions.
products:
  - Tableau Next
release: "264"
---
# Apply Conditional Formatting to Visualize Dashboard Data Performance

Improve your data visualization by adding conditional formatting to Tableau Next dashboards. Create custom rules to automatically highlight important data, making it easier to analyze and interpret key performance metrics. By applying custom text formatting, you can quickly identify areas of success or those needing attention, which helps you make more informed decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24035e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24035e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24035e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. Add a text widget to the dashboard, or edit one that already exists.
2. Click **Insert Data** and select a measure on the next screen to add to the widget.
    
    ![Insert Data button for a Text widget.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_conditional_format.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Dimensions don't currently support conditional formatting.
3. Choose how you want to combine your data with the Aggregation Type dropdown menu. If no values are calculated, enter an optional static value in the No Result Text field. Click **Done**.
    
    ![Adding a sum aggregation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_conditional_format_2.png)
4. Click the Design tab and then **Create Rule**.
    
    ![Creating a conditional formatting rule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_conditional_format_3.png)
5. Select the measure for the rule. Then, build a condition and desired format.
    
    ![Adding a condition and format if the measure is less than 500,000 to show the value in bold red.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_dashboard_conditional_format_4.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note The measure’s format is determined by the measure itself and can’t be derived from a different measure.
6. To add another condition for the rule, click **Add Condition**.
7. Click **Done** when finished.

Considerations for Conditional Format Rules:

- When you set multiple conditions within a single rule, they’re all applied at the same time.
- When conditions overlap, their formats will combine.
- When rules conflict, the most recently created rule is applied.