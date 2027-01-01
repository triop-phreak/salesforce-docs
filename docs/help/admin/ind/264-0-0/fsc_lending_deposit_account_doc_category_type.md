---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6597c0298a5388ae59fd8a98da7d4866f9afce81591b88f3a0943359eed9f3af
title: Create a Document Category Document Type for Retail Deposit Account Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_doc_category_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_doc_category_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92689f08b806565882ef8b26b4130ab2cdb6f7dbe479c488800287a006577d1e
description: Create Document Category Document Types to define the identity and supporting documents that applicants must upload during the deposit account opening process. Defining these types makes sure that the document labels referenced in your decision matrix exactly match the records in your org, preventing upload errors.
products:
  - Financial Services
release: "264"
---
# Create a Document Category Document Type for Retail Deposit Account Origination

Create Document Category Document Types to define the identity and supporting documents that applicants must upload during the deposit account opening process. Defining these types makes sure that the document labels referenced in your decision matrix exactly match the records in your org, preventing upload errors.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d270392e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270392e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270392e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270392e71 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270392e71 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d270392e71 ">To run the qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d270392e71 ">
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Category Document Type, and then select **Document Category Document Type**.
2. Click **New Document Category Document Type**.
3. Enter a name for the document type. For example, enter Driving\_License or Passport.
4. Select the document category that applies to your deposit account product.
5. Save your changes.
6. Repeat these steps for each document type your applicants are required to upload.