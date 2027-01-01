---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c439dc5f9677152cd8c006610295007a14d2cdbdfa1366ceb668dae7226630
title: Show or Hide Missing Values in a Visualization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_viz_show_hide_missing_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_viz_show_hide_missing_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adf3e14c21d22d9a8f5b4266d659996a5ee566b40efb07dc8e806b89af87b643
description: Identify gaps in your Tableau Next visualization by displaying dates or bins with no corresponding values. Or hide them for a cleaner view when the gaps aren’t relevant to your analysis.
products:
  - Tableau Next
release: "264"
---
# Show or Hide Missing Values in a Visualization

Identify gaps in your Tableau Next visualization by displaying dates or bins with no corresponding values. Or hide them for a cleaner view when the gaps aren’t relevant to your analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16710e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16710e56 ">To show or hide missing values in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16710e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, show months with no recorded sales to identify periods without sales activity.

1. Open the visualization in the Viz Builder.
2. On the Rows or Columns shelf, open the date or bin field’s context menu.
3. To hide dates or bins with no corresponding values, deselect **Show Missing Values**. To display them, select **Show Missing Values**.
    
    ![Tableau Next field’s context menu option to show or hide missing values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_show_missing_values.png)