---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6d6dfc28f067c4db9f415c8618ecb971c855d53b06dc9125fdac9921f8207a9
title: Add Dimensional Hierarchies to Data 360 Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_add_dimension_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_add_dimension_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5745121231edb33d58a187cce9d4143744095e314a43954c8b562eb441ac0ddc
description: Explore data across different levels of granularity by using dimension hierarchy in your Data 360 reports. Drill down or roll up your data structure to uncover the exact insights you need.
products:
  - Cross Cloud
release: "264"
---
# Add Dimensional Hierarchies to Data 360 Reports

Explore data across different levels of granularity by using dimension hierarchy in your Data 360 reports. Drill down or roll up your data structure to uncover the exact insights you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62905e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62905e74 ">To create, edit, and delete reports in private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62905e74 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62905e74 ">To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62905e74 ">Report Builder (Lightning Experience)</td>

          </tr>
        </tbody>
      </table>

1. Create a Data 360 report based on a [semantic model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&language=en_US), and open the report in edit mode.
2. In the Fields panel, search for the dimension hierarchy field and drag it into the Group Rows section.
3. To drill down and display the next level in the hierarchy, click **+** next to the dimension hierarchy field, or select **Drill Down** from the column actions menu. For example, you can drill down from year to quarter, quarter to month, and month to day.
    
    ![Drill down option in CIO history reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_dimensional_hierarchies_drill_down.png)
4. To roll up to the top level of the hierarchy, click **X** next to the to the dimension hierarchy field or select **Remove Group** from the column actions menu.
    
    ![Roll up option in CIO history reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_dimensional_hierarchies_roll_up.png)