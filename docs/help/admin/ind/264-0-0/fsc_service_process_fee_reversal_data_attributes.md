---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a5b1b05e12d80326fbb9147e5f62f32d9bd2c846cd867bf3d2bb5f960394403
title: Add Data Attributes to Store Fee Reversal Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_fee_reversal_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_fee_reversal_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc197c9ce0e410e0e628df13ea05f9605d97ac799ba33b6b654eff8fc7a7cf45
description: Optionally, create data attributes to store information from a client. The Fee Reversal service process has predefined data attributes. You can create more as needed to meet the needs of your business.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes to Store Fee Reversal Data

Optionally, create data attributes to store information from a client. The Fee Reversal service process has predefined data attributes. You can create more as needed to meet the needs of your business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247225e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247225e38 ">To set up Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247225e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case
                and Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247225e38 ">To use Fee Reversal service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247225e38 ">
              <p>Industries Service Process, Industry Service Excellence, and OmniStudio</p>
              <p>Case, and
                Service Catalog Request Items objects: Read, Create, Edit, Delete</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Edit an existing service process or create one.
3. Select **Data Attributes** and then click **New Data Attribute**.
    
    ![Fee reversal fee reversal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_data_attributes.png)
4. Enter an Attribute Name and API Name.
5. Select an **Attribute Type**.
6. Select a **Data Type**.
7. Optionally, select a Parent Attribute.
8. Optionally, enter a Default Value and Description.
9. Optionally, select **Required**.
    
    ![New data attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_fee_reversal/fsc_service_process_fee_reversal_new_attribute.png)
10. Click **Add**.
11. Save your changes.