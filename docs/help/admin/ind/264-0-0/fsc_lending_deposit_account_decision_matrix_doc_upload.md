---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b520174088ba8cf0cf6a01c43a0ce00e06ce6415d215b72de687cbe971531abe
title: Create a Decision Matrix to Configure Document Upload for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_decision_matrix_doc_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_decision_matrix_doc_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59f6d1f96c1f0a59560203240a4b8b1397cbdebabc16e56a074bd60e85de1700
description: Create the LendingDocumentTypes decision matrix to automatically determine which supporting documents a primary applicant or co-applicant must upload based on the selected deposit account product. This matrix eliminates manual document checklist management and ensures consistent compliance across all applications.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix to Configure Document Upload for Retail Deposit Account Origination

Create the LendingDocumentTypes decision matrix to automatically determine which supporting documents a primary applicant or co-applicant must upload based on the selected deposit account product. This matrix eliminates manual document checklist management and ensures consistent compliance across all applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d340747e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340747e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340747e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340747e71 ">To create decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340747e71 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340747e71 ">To run decision matrix:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340747e71 ">
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create three columns with these values:
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | productId | Input | Text |
    | applicantType | Input | Text |
    | level | Input | Text |
    | docTypeLabel | Output | Text |
2. Add a row for each applicant type and product combination, and enter the corresponding document type label in the docTypeLabel column. For example, enter Driving\_License or Passport.
3. Save your changes and activate the decision matrix.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The docTypeLabel output value must exactly match the document type names defined in the Document Category Document Type records.