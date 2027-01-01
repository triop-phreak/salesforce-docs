---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fa94ca6241fc2d078d12508b3226720a0002719e3997473edf9eefde2e21460
title: Change the Chart Scale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_change_chart_scale.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_change_chart_scale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d12b7ffbb96b0cc81d50622320e0c8601e53d5dc477b9512824e8aff37c6d0d
description: With some data, a chart displays values that range widely on an axis and make the visualization more difficult to understand. You can constrict the range's scale by applying a logarithmic scale. Scaling is available for certain charts only.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Change the Chart Scale

With some data, a chart displays values that range widely on an axis and make the visualization more difficult to understand. You can constrict the range's scale by applying a logarithmic scale. Scaling is available for certain charts only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62916e72">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62916e72 ">To view visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62916e72 ">Use CRM Analytics</td>

            </tr>
          </tbody>
        </table>

1. To open the chart's properties, click ![chart properties menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_options_icon.png).
2. Open the panel for the vertical axis, and click **Log Scale**.
    
    Depending on the type of chart being used, the vertical axis, or y axis, could also be called the left or right axis.
    
    ![line chart with log scale enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_log_scale.png)