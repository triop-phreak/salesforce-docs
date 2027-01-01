---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f24c787552bc234fd6895efd3daa1adb5d936268255a935d4a7e6db938b16b
title: Customize the Page Layouts With Source System ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_source_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_source_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04becb58610e824be38f0d4567d92ccb0214e92225003f83436025832581476b
description: Add the Source System ID field to the Financial Account and Account page layouts. This field shows the ID of the record in the core banking system. The ID determines which account to pull data from in the core banking system.
products:
  - Financial Services
release: "264"
---
# Customize the Page Layouts With Source System ID

Add the Source System ID field to the Financial Account and Account page layouts. This field shows the ID of the record in the core banking system. The ID determines which account to pull data from in the core banking system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108200e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108200e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108200e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>Decision Matrix, Decision Matrix Columns, Decision Matrix Rows,
                Decision Matrix Versions, Expression Set, Expression Set Object Aliases,
                Expression Set Step Relationships, Expression Set Versions objects Read, Create,
                Edit, Delete, View All Records</p>
              <p>AND</p>
              <p>Financial Services Cloud Extension
                OR FSC Service</p>
              <p>OR</p>
              <p><span>Financial Services Cloud</span>
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108200e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108200e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, and Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects: Read, Create, Edit, Delete</p>
              <p>Decision Matrix,
                Decision Matrix Columns, Decision Matrix Rows, Decision Matrix Versions,
                Expression Set, Expression Set Object Aliases, Expression Set Step Relationships,
                Expression Set Versions objects: Read, View All Records</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension</p>
              <p>OR</p>
              <p><span>Financial Services Cloud</span>
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

The Financial Services Cloud managed package must be installed in Salesforce before you can complete these steps.

1. Update the page layouts.
    1. In Setup click **Object Manager**.
    2. In the search box, enter Financial Account and select **Financial Account (Banking) Layout**.
    3. Click **Page Layouts**.
    4. In the Quick Find box, enter Source System ID.
    5. Drag the Source System ID field to the Information pane.
        
        ![Source system ID field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_source_system_id.png)
    6. Save your changes.
    7. Complete steps b through f for other Account and Financial Account page layouts.
2. Update the Source System ID field.
    1. From the App Launcher, select **Retail Banking Console**.
    2. From the Retail Banking Console app menu, click **Financial Accounts**.
    3. Select a Financial Account.
    4. Update the Source System ID field with your core banking system ID.
    5. Complete steps b through d for other Account and Financial Account page layouts.