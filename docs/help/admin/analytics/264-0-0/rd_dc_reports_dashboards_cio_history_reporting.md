---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 254c3a017356d33b19c541eb10140dcef3f5273c4c3ccc3ce562b7e3d14c89a9
title: Create a Data 360 Report on Calculated Insight Object History (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_dashboards_cio_history_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_cio_history_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa567a209e3851fcac927a8836d022797fd1dfdcb1ca609b684065f0776f5899
description: Analyze historical data trends by building reports on Calculated Insight Object (CIO) history. Compare metric snapshots across different time periods. CIO history reports support only aggregated tables, such as summary or matrix tables. Detail rows aren't supported.
products:
  - Cross Cloud
release: "264"
---
# Create a Data 360 Report on Calculated Insight Object History (Beta)

Analyze historical data trends by building reports on Calculated Insight Object (CIO) history. Compare metric snapshots across different time periods. CIO history reports support only aggregated tables, such as summary or matrix tables. Detail rows aren't supported.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Data 360 Reports on Calculated Insight Object History is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d73902e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73902e87 ">To create, edit, and delete reports in private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73902e87 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73902e87 ">To create, edit, and delete reports in public and private folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73902e87 ">Report Builder (Lightning Experience)</td>

          </tr>
        </tbody>
      </table>

Before you create a report on historical data, enable [history tracking](https://help.salesforce.com/s/articleView?id=data.c360_a_insight_apply_history_tracking.htm&language=en_US) on the source calculated insight.

1. In Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**. Then, select **Enable reporting on CIO History in Data Cloud Reports (Beta)**.
2. From the Report Builder, create a report on Calculated Insight History. For example, to report on opportunity calculated insight history, select **Opportunity CIO History** report.
3. On the Outline tab, click **+** next to Snapshot Dates to select specific dates for historical comparison. You can select predefined options, such as 1 Month Ago, First Day Last Month, 4 Weeks Ago, etc . Or, select custom dates from the Choose Snapshot date option.
4. In the Groups section, add the **Snapshot Date** field to either Group Rows or Group Columns.
5. In the Columns section, add the aggregatable measures to report on. You can add only aggregatable measures to the Columns section.
    
    By default, measures are aggregated by the Snapshot Date using SUM.
6. Run the report to view the aggregated historical data across the selected snapshot dates.

- **[Generate Trend Charts for Calculated Insight Object History (Beta)](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_dashboards_trend_charts_cio_history.htm&release=264.0.0&type=5)**  
    Visualize how your metrics evolve over time by tracking patterns, such as segment growth or account transitions. When you use snapshot dates to compare historical data points directly in Data 360 reports, you can identify trends and improve forecast accuracy.