---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c83aebde2e0c1c2374cb1d8530403c03d75f2767c933b741b4b955c1d873b1
title: Create a Data Share Target to Connect with Microsoft OneLake (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_share_target_onelake.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_onelake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ec96e02324f77df7542d99de0ebe6d2130b2b5aab15e32b9f98a95f869a9c3b
description: To establish connectivity with a Microsoft OneLake account, create a data share target in Data 360.
products:
  - Data 360
release: "264"
---
# Create a Data Share Target to Connect with Microsoft OneLake (Beta)

To establish connectivity with a Microsoft OneLake account, create a data share target in Data 360.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Microsoft OneLake data sharing is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d116112e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116112e80 ">To create a data share target:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116112e80 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

- To enable the feature, go to **Data Cloud Setup**. In the Quick Find box, type Feature Manager and select it. Click Enable next to **Data Share for OneLake (Beta)**. You can disable the feature at any time.
- From Microsoft, get the Azure tenant ID and the Service Account ID. For more information, see [Microsoft’s documentation](https://learn.microsoft.com/en-us/fabric/onelake/shortcuts/create-salesforce-data-360-shortcut).

1. In Data 360, on the Data Shares Target tab, click **New**.
2. For the connection type, select **Microsoft OneLake (Beta)**, and click **Next**.
3. Enter these details.
    1. For **Label**, enter a display name of up to 20 characters for the data share target.
        
        The API name matches the label. To use a different API name, edit the API name.
    2. Enter the **Azure Tenant ID** and the **Service Account ID** that you collected in the prerequisites.
4. Copy the **Core Tenant ID** and **Tenant Endpoint**, and share them with your OneLake admin. The OneLake admin creates a connection in Microsoft OneLake. For more information, see [Microsoft’s documentation](https://learn.microsoft.com/en-us/fabric/onelake/shortcuts/create-salesforce-data-360-shortcut).
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note During beta, views aren’t supported. Shared Data 360 objects are available in Microsoft OneLake as tables. Salesforce filters aren’t applied, hence all rows are available in Microsoft OneLake.