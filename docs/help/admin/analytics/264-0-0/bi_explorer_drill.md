---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c19dc328a682b9887c730d38b5994c2be97887e9870f082f5394c141e4fdc057
title: Drill Deeper Into Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_drill.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_drill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d28e0aa4a50f92a6b4c315c552c461c8e53c10e9b02c6393a304f6b213d6cb8
description: You can drill deeper into your data to explore the underlying information and surface hidden insights.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Drill Deeper Into Data

You can drill deeper into your data to explore the underlying information and surface hidden insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179525e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179525e72 ">To view visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179525e72 ">Use CRM Analytics</td>

            </tr>
          </tbody>
        </table>

1. Select the data you want to drill into by clicking datapoints in a chart or rows in a table.
    
    For multiple selections, continue clicking, or click and drag to use a selection box. To deselect datapoints or rows, click them. To undo all selections, click the space just outside the datapoints or table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Drill selections are not available in values tables.
    
    ![horizontal bar chart with bars selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_bar_selection.png)
2. To open the Drill Into This By... menu, right-click the data or click ![Drill button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_icon_drill_menu.png).
    
    ![horizontal bar chart with one bar selected and drill menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_drill.png)
3. To view the underlying data for a dimension, select it from the Drill Into This By... menu.
    
    A new visualization grouped by the selected dimension and filtered by the selected data appears in place of the previous visualization.
    
    ![horizontal bar chart showing selected data showing the selected dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_bar_drill_result.png)
    
    To return to the previous table or visualization, click ![explorer undo button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_undo_button.png).