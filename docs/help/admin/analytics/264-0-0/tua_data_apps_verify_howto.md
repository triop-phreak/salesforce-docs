---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7bcc55d298bae64500bcdcb3e166672e579c90fa905d632fc59a5e95a0f4fd
title: Verify the Data in a Tableau Next Data App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_apps_verify_howto.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_verify_howto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e1d5c7f7053282b00376575bf0d295f247a7ddd245ad17233c4506a4250d4ef
description: Inspect the queries and sample data behind charts, KPIs, and other components to verify their accuracy. See how values are calculated, review query definitions and requests, and view the results in a table. Reduce the time and tokens you spend using an AI client to verify the app’s data.
products:
  - Tableau Next
release: "264"
---
# Verify the Data in a Tableau Next Data App

Inspect the queries and sample data behind charts, KPIs, and other components to verify their accuracy. See how values are calculated, review query definitions and requests, and view the results in a table. Reduce the time and tokens you spend using an AI client to verify the app’s data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62849e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62849e56 ">To review data in Tableau Next Data Apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62849e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

To inspect the data behind a component in your data app, complete these steps:

1. Open the app you want to verify.
    
    - If you’re previewing the app, click the **Data** tab in your AI client’s preview.
    - After the app is published, open it in Tableau Next and select **Data** from the drop-down menu.
2. In the **Data on this page** pane, select the chart, KPI, or query you want to inspect.
3. Review the details you need.
    
    - Click **Overview** to review the data source, calculations, and filters.
    - On the **How it’s built** tab, under **Definition**, click **JSON** to review the query definition or **Request** to review the request sent to retrieve the data.
    - Click **View as table** to inspect the query results.
    
    **Query results on the Data tab of a Tableau Next Data App.**
    
    ![Details from the Data Panel in Tableau Next Data App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_apps_queryverify.png)