---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65bc0c2c5165beae1064b17c1987d8f0948cca0f9f967c38c9edf95a27a07625
title: Generate Trend Charts for Calculated Insight Object History (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_dashboards_trend_charts_cio_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_trend_charts_cio_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0823a38a8e1e2ce1bc08ba9b06d5c6515120f57593962d0f90eb52e8e769b904
description: Visualize how your metrics evolve over time by tracking patterns, such as segment growth or account transitions. When you use snapshot dates to compare historical data points directly in Data 360 reports, you can identify trends and improve forecast accuracy.
products:
  - Cross Cloud
release: "264"
---
# Generate Trend Charts for Calculated Insight Object History (Beta)

Visualize how your metrics evolve over time by tracking patterns, such as segment growth or account transitions. When you use snapshot dates to compare historical data points directly in Data 360 reports, you can identify trends and improve forecast accuracy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d56054e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56054e74 ">To create, edit, and delete reports in private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56054e74 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56054e74 ">To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56054e74 ">Report Builder (Lightning Experience)</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Create a Data 360 report using the Calculated Insight History object.
- To enable trend comparison, select at least two snapshot dates on the Outline tab.

1. In the Report Builder, click the **Chart Properties** ![Chart properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_dc_chart_properties_icon_trend_chart.png)icon.
2. Set the X-Axis to **Snapshot Date**. The snapshot dates selected in your report outline serve as data points for the chart.
3. Set the Y-Axis to the aggregatable measure that you want to visualize, such as **Pipeline Value** or **Member Count**.
4. To see every available data point between your selected snapshots, select **Show all intermediate snapshot dates**.
    
    This option is disabled if you configure only one snapshot date for the report. When enabled, the chart displays all stored data points between your earliest and latest selected snapshot dates.
5. Select a line chart for the most effective visualization of trends over time.
    
    The trend chart displays your metrics across the historical timeline. On the report run page, click the top-level metrics to open the trend chart in a window for quick analysis of percentage changes between snapshots.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note The Show all intermediate snapshot dates setting is not available for dashboards.