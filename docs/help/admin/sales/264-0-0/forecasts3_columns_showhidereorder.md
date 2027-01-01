---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ac6a6fef412a5bd825dba384cc1ef182ef9bf6a991cd0d8d14add94f9dcdefb
title: Show, Hide, and Reorder Pipeline Forecast Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_columns_showhidereorder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_columns_showhidereorder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8fe59760f442010bdd8be09e3d15f17cda80bde2d23cc604575b3f314b4cd66
description: Customize the display of most standard and custom forecast columns on the forecasts page. For example, you can position a custom Most Likely column to appear next to the Open Pipeline column.
products:
  - Sales Cloud
release: "264"
---
# Show, Hide, and Reorder Pipeline Forecast Columns

Customize the display of most standard and custom forecast columns on the forecasts page. For example, you can position a custom Most Likely column to appear next to the Open Pipeline column.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25328e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25328e73 ">To view the Forecasts Settings page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25328e73 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Forecasts OR Allow Forecasting OR
                delegated forecast manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25328e73 ">To create and manage a forecast type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25328e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The time period is always the first column on the forecasts page. If quotas are enabled, the quota column is always the second column. The lock icon indicates that you can’t reorder or hide these columns.

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
2. Under Available Forecast Types, select **Select Columns to Display** from the quick actions for a forecast type.
3. Select columns to appear and reorder them as needed. Then click **Done**.
    
    ![Select columns to display page with Best Case Forecast column selected to be hidden](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/sales_pipe_visibility/images/forecasts3/forecasts3_custom_columns_show_hide.png)

#### See Also

- [Add Custom Calculated Columns to Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_create_custom_columns.htm&release=264.0.0&type=5 "To track metrics that help to generate more accurate and data-driven forecasts, add columns that show values calculated using a formula that you define.")
- [Considerations for Custom Calculated Columns in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_considerations_custom_columns.htm&release=264.0.0&type=5 "Before you add custom calculated columns to your forecast types, review some considerations.")