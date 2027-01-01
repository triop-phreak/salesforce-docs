---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c1dd3dc0ab7697980943fa4dcef11f438f42f96edeafc48b0c4148df7771221
title: Map the Financial Account Transaction Data Lake Objects to Data Model Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_map_transaction_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_map_transaction_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab689c48db7ef0806d3d36e787288d770a70afd6a29a36d87e95099772eb4d24
description: After you connect your external data source to Data 360, create connections to map the Financial Account Transaction Data Lake Object (DLOs) and the Financial Account Transaction data model object (DMOs).
products:
  - Financial Services
release: "264"
---
# Map the Financial Account Transaction Data Lake Objects to Data Model Objects (Managed Package)

After you connect your external data source to Data 360, create connections to map the Financial Account Transaction Data Lake Object (DLOs) and the Financial Account Transaction data model object (DMOs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d359370e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d359370e73 ">To use <span>Data 360</span> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d359370e73 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Before you map a data object to a data space, review [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&language=en_US) to understand the requirements and DMO relationships.

Map the Data Lake Objects (DLOs) attributes to the Data Model Objects (DMOs) attributes.

1. In Data 360, click the **Data Lake Objects** tab.
2. Click **Financial Account Transaction DLO**.
3. Click **Start** in the mappings section.
4. Select **Financial Account Transaction** on the right side of the screen.
5. Map the fields for each data lake object based on the table.
6. Save your changes.

Data Lake Object Mappings

   
| DLO Name | DLO Attribute | DMO Name | DMO Attribute |
| --- | --- | --- | --- |
| Financial Account Transaction DLO | Acquiring Bank Name | Financial Account Transaction | Acquiring Bank Name |
| Financial Account Transaction DLO | Authorization Record Text | Financial Account Transaction | Authorization Record Text |
| Financial Account Transaction DLO | Card Scheme Name | Financial Account Transaction | Card Scheme Name |
| Financial Account Transaction DLO | Cash Flow Type | Financial Account Transaction | Cash Flow Type |
| Financial Account Transaction DLO | Currency | Financial Account Transaction | Currency |
| Financial Account Transaction DLO | Description | Financial Account Transaction | Description |
| Financial Account Transaction DLO | Financial Account ID | Financial Account Transaction | Financial Account ID |
| Financial Account Transaction DLO | Financial Account Transaction Status | Financial Account Transaction | Financial Account Transaction Status |
| Financial Account Transaction DLO | Financial Account Transaction Type | Financial Account Transaction | Financial Account Transaction Type |
| Financial Account Transaction DLO | Forex Conversion Charge Amount | Financial Account Transaction | Forex Conversion Charge Amount |
| Financial Account Transaction DLO | Id | Financial Account Transaction | Id |
| Financial Account Transaction DLO | Issuing Bank Name | Financial Account Transaction | Issuing Bank Name |
| Financial Account Transaction DLO | Merchant Category Code | Financial Account Transaction | Merchant Category Code |
| Financial Account Transaction DLO | Merchant Name | Financial Account Transaction | Merchant Name |
| Financial Account Transaction DLO | Name | Financial Account Transaction | Name |
| Financial Account Transaction DLO | Running Balance Amount | Financial Account Transaction | Running Balance Amount |
| Financial Account Transaction DLO | Secret Key Identifier | Financial Account Transaction | Secret Key Identifier |
| Financial Account Transaction DLO | Source System Identifier | Financial Account Transaction | Source System Identifier |
| Financial Account Transaction DLO | Source Transaction Identifier | Financial Account Transaction | Source Transaction Identifier |
| Financial Account Transaction DLO | Source Transaction Type Code | Financial Account Transaction | Source Transaction Type Code |
| Financial Account Transaction DLO | Target Account Identifier | Financial Account Transaction | Target Account Identifier |
| Financial Account Transaction DLO | Transaction Amount | Financial Account Transaction | Transaction Amount |
| Financial Account Transaction DLO | Transaction Date | Financial Account Transaction | Transaction Date |
| Financial Account Transaction DLO | Transaction Location Name | Financial Account Transaction | Transaction Location Name |
| Financial Account Transaction DLO | Transaction Posted Date | Financial Account Transaction | Transaction Posted Date |
| Financial Transaction Category | Financial Transaction Category | Financial Account Transaction | Financial Transaction Category |