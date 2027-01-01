---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99c91ed9a19ec9196485a265175ee5d74d987ea6c8aacbab2f7d8a63f9fff8b1
title: Edit the Forecast Dashboard Data Source Connection Make Sure Quotas Data Is Accurate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_wave_update_dataset_edit_data_source_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_update_dataset_edit_data_source_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e92b833df25a0f21748ad3ada8ed6e9bfa60634f29cac32a08170208600992c7
description: If Sales Analyticsquotas numbers look higher than expected in the Forecast dashboard, it can be because the app counts some quotas twice. To make sure that the dashboard accurately reflects your team’s quotas, specify the dataset field the dashboard uses as its data source
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Edit the Forecast Dashboard Data Source Connection Make Sure Quotas Data Is Accurate

If Sales Analyticsquotas numbers look higher than expected in the Forecast dashboard, it can be because the app counts some quotas twice. To make sure that the dashboard accurately reflects your team’s quotas, specify the dataset field the dashboard uses as its data source

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17721e25">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17721e25 ">To create and manage CRM Analytics apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17721e25 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17721e25 ">&nbsp;</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17721e25 ">Edit CRM Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

The Forecast dashboard automatically rolls up quota amounts from a manager's direct reports. If the manager also has a quota assigned, that amount is rolled up with the team’s quota amount, which can cause the manager’s quota to be counted twice. To avoid double counting, assign different quota amounts to managers than the sum of their reps' quotas. Here’s how to do that.

1. Open the Forecast dashboard, and click ![Analytics edit dashboard (pencil) icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_icon.png) to edit it.
2. Click ![Analytics edit dashboard options (dot, dot, dot) icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_options.png) in the upper right corner to open more options.
3. Select **Connect Data Sources**.![Analytics edit dashboard connect data sources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_connections.png)
4. In the **Data Source Connections** window, scroll to find the **RoleNames** connection and click ![Analytics edit dashboard (pencil) icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_icon.png) to edit it.![Edit Data Source Connections in Analytics dashboards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_edit_connections.png)
5. In the **New Connection** dialog box, look for the **Data Source** field containing the word ‘quota’. This field is the data source for the Quota dataset. Click ![Analytics edit dashboard (pencil) icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_icon.png) to edit it.![Create new connection in Analytics dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edit_dashboard_new_connection.png)
6. Select the **Quota** dataset. In the list of fields, scroll to find the **User.UniqueUserName** field and select it.
7. In the **New Connection** dialog, click **Update**. Then click **Close** in the **Data Source Connections** window.
8. Click the disk icon in the upper right corner to save the dashboard.