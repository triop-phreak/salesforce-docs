---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42c0c83bc5fa6d7a555158beccf353a1994f67db5bdab4d403912a7ea42a458d
title: Create the Related Parties Documents Decision Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_decision_matrix_party_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_decision_matrix_party_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d375922a71785a3ecf0743eb07ffcf02005b9cb5d190be11abba5f29650a37c3
description: Create the DepositRelatedPartiesDocumentTypes decision matrix to automatically determine which documents each related party must upload based on the selected product and party type.
products:
  - Financial Services
release: "264"
---
# Create the Related Parties Documents Decision Matrix

Create the DepositRelatedPartiesDocumentTypes decision matrix to automatically determine which documents each related party must upload based on the selected product and party type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d216923e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216923e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216923e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216923e71 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216923e71 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216923e71 ">To run qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216923e71 ">
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create four columns with these values:
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | productId | Input | Text |
    | applicantType | Input | Text |
    | level | Input | Text |
    | docTypeLabel | Output | Text |
2. Add a row for each applicant type and product combination, and enter the corresponding document type label in the docTypeLabel column.
    
    Example rows:
    
       
    | productId | applicantType | level | docTypeLabel |
    | --- | --- | --- | --- |
    | 01tfiP000000ntZABQ | Guarantor | ApplicationFormProduct | Driving\_License |
    | 01tfiP000000ntZABQ | Controlling Party | ApplicationFormProduct | Driving\_License |
    | 01tfiP000000ntZABQ | Beneficial Owner | ApplicationFormProduct | Passport |
    | 01tfiP000000ntZABQ | Authorized Signer | ApplicationFormProduct | Driving\_License, Passport |
3. Save your changes and activate the decision matrix.

The active decision matrix now identifies the documents required for each related-party type and business deposit account product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The docTypeLabel output value must exactly match the document type names defined in the Document Category Document Type records.