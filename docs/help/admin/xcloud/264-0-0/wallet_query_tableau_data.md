---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29248ba52daed552bf518623d172a975d039c6b30db1698f58142c099e4eced7
title: Query Digital Wallet Data in Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_query_tableau_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_query_tableau_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d51cf4502797ba706193cc0d09e3db0208c54c2c2d8bc37be7a99a3e03897e2d
description: To analyze and visualize Digital Wallet data in Tableau, you can link to Data Cloud with Tableau’s Data Cloud Connector and query directly from Digital Wallet’s Data Lake Objects (DLOs). Learn how on this page.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Query Digital Wallet Data in Tableau

To analyze and visualize Digital Wallet data in Tableau, you can link to Data Cloud with Tableau’s Data Cloud Connector and query directly from Digital Wallet’s Data Lake Objects (DLOs). Learn how on this page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Lightning Experience, Tableau Cloud, Tableau Desktop, Tableau Prep, and Tableau Server</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12317e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e63 ">To use Digital Wallet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e63 ">View Consumption user permission </td>

          </tr>
        </tbody>
      </table>

Before you begin, see Salesforce Help: [Unlock Hidden Insights with Tableau](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_for_tableau.htm&language=en_US) to understand how to use Tableau in Data Cloud.

1. First, add [Digital Wallet DLOs](https://help.salesforce.com/s/articleView?id=xcloud.wallet_view_dlos.htm&language=en_US) to your [data space](https://help.salesforce.com/s/articleView?id=data.c360_a_add_data_lake_objects_to_a_data_space.htm&language=en_US).
2. Then to link Tableau to Data Cloud, use Tableau’s Data Cloud connector. Follow the [Data Cloud connector instructions](https://help.tableau.com/current/pro/desktop/en-us/examples_data_cloud.htm#connect-to-data-cloud) based on the Tableau product you use.
3. While enabling Data Cloud connector, ensure that you select these items:
    1. Select the data space for the Digital Wallet DLOs.
    2. Select the Digital Wallet DLOs you added to the data space.
4. In Tableau, select the following Digital Wallet tables as data sources in your workbook: `TenantHourlyEntitlementConsumption` and `TenantDailyEntitlementConsumption`.