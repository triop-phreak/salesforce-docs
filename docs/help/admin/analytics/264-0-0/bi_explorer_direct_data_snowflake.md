---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c578fa66ccaf71207c3e18c7d55c43b16bdfccdffe0f8449264e2428b4f636b
title: Explore Data Directly in Snowflake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_direct_data_snowflake.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_direct_data_snowflake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f08a08478c5056c527f6138ae4060b815a35d82ba653fa48cef769a23c26c5d
description: After you complete setup, CRM Analytics Direct Data for Snowflake lets you run queries on the dataset associated with the connection in real time. You can also build dashboard charts and tables based on the queries you run on Snowflake data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Explore Data Directly in Snowflake

After you complete setup, CRM Analytics Direct Data for Snowflake lets you run queries on the dataset associated with the connection in real time. You can also build dashboard charts and tables based on the queries you run on Snowflake data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17889e34">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17889e34 ">To create live connections to Snowflake:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17889e34 ">Enable CRM Analytics Direct Data for external data sources</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17889e34 ">To explore data directly in Snowflake:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17889e34 ">Explore External Data Directly</td>

        </tr>
      </tbody>
    </table>

To begin exploring, click the live dataset from the Datasets tab in Analytics Studio.

![Live Data Connections in CRM Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_live_data_list_snowflake.jpg)

Data stored in the Snowflake object opens in a lens, which you can interactively explore and visualize.

![Objects in Snowflake Warehouse](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_live_data_snowflake_objects.jpg)