---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dc8444bed88f627a265ed0729e7225eefe16a0a2b0e3103feeb3c702a6078d0
title: Create the Business Firm Documents Decision Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_decision_matrix_firm_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_decision_matrix_firm_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c82eaa3e1db891bde173a6c93d0c76c8f2ce1556a4d8104c57598014c5637ede
description: Create the DepositBusinessFirmDocumentTypes decision matrix to automatically determine which firm-level documents the business must upload based on the selected product.
products:
  - Financial Services
release: "264"
---
# Create the Business Firm Documents Decision Matrix

Create the DepositBusinessFirmDocumentTypes decision matrix to automatically determine which firm-level documents the business must upload based on the selected product.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d345155e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d345155e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d345155e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d345155e71 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d345155e71 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d345155e71 ">To run the qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d345155e71 ">
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create three columns with these values:
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | productId | Input | Text |
    | level | Input | Text |
    | docTypeLabel | Output | Text |
2. Add a row for each product, and enter the corresponding document type label in the docTypeLabel column.
    
    Example rows:
    
      
    | productId | level | docTypeLabel |
    | --- | --- | --- |
    | 01tfiP000000ntZABQ | ApplicationFormProduct | Annual\_Statement, Cash\_Flow\_Statement |
3. Save your changes and activate the decision matrix.

The active decision matrix now identifies the firm-level documents required for each business deposit account product.