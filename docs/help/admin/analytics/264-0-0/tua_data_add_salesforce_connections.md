---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95d008645355480eb64d03951157e4e455a603d541663b96288ad824c3152ede
title: Upload Salesforce CRM Data Directly into Tableau Next (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_salesforce_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_salesforce_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e832ed93d28c209f3bf990a8259f451c7aa45647f6cbbf740359c8cf2e50f709
description: You can now convert standard and custom CRM objects into Data Lake Objects without leaving Tableau Next.
products:
  - Tableau Next
release: "264"
---
# Upload Salesforce CRM Data Directly into Tableau Next (Beta)

You can now convert standard and custom CRM objects into Data Lake Objects without leaving Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38663e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38663e56 ">To upload data into Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38663e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Salesforce Connections is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

1. On the workspace tab, select an existing workspace or create one.
2. Click **Add**, select **Data**, select **Salesforce Connections (Beta)**.
3. Select your org and click **Continue**.
    
    ![Selecting an org for the Salesforce Connections connector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_add_salesforce_connections.png)
4. Select an object, inspect the fields to verify that the data is appearing correctly.
5. To add the data to Data 360, select one or more sheets and click **Create Data Lake Object**. You can also use the data to create a semantic model or visualization.