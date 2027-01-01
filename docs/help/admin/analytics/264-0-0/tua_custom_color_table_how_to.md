---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 146c45a63482f96153155b6b243ae0150d56624588ce284c486a0c805077b96a
title: Highlight Data Patterns in Tables with Color Encoding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_custom_color_table_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_custom_color_table_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1235d1df929e6e805d1f45f6fdeba99a1ecf2d897793b74c501544e57fa42fe3
description: Apply color or a range of colors to measure values or their cell backgrounds in a Tableau Next table to highlight key values, such as profit or sales. Use calculated fields with color encoding to highlight values that meet specific criteria.
products:
  - Tableau Next
release: "264"
---
# Highlight Data Patterns in Tables with Color Encoding

Apply color or a range of colors to measure values or their cell backgrounds in a Tableau Next table to highlight key values, such as profit or sales. Use calculated fields with color encoding to highlight values that meet specific criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8890e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8890e56 ">To customize colors in a Tableau Next tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8890e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, pinpoint underperforming product categories by creating a calculated field that evaluates profitability. Then assign colors based on the results.

1. In Table view, drag a measure or calculated field onto **Color** in the **Marks** section. For the table in the example, select the calculated field that indicates the profit status for each product.
    
    ![Apply custom color to Tableau Next table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_table_color_encoding.png)
2. To apply color to cell values or backgrounds, click **Text** or **Bar** from the **All** dropdown menu.
3. To customize colors applied to the table, click **Color**.
4. Set colors for **Start Value** and **End Value**.
5. To include a midpoint, select **Center Value** and set its color.
    
    To restore default values, click ![Tableau Next Reset button in Tableau Next Edit Color](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_resetbutton.png) in the **Edit Colors** window.

![Custom colors applied to Tableau Next table view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_table_color_applied.png)