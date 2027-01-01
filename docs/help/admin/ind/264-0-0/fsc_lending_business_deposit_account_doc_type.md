---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f10c1d3a3dac56028157f236ca2402edb84a9331b12a57bae84688a0109a7f71
title: Create Document Types for Business Deposit Account Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_doc_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_doc_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ced75c26e17208a8b54ed53e75a4a2bc5d244e89de76bf1243aa2fce782f512
description: Create Document Types to define the business and identity documents that applicants must upload during the account opening process. Defining these types makes sure that the document labels referenced in your decision matrices exactly match the records, preventing upload errors.
products:
  - Financial Services
release: "264"
---
# Create Document Types for Business Deposit Account Intake

Create Document Types to define the business and identity documents that applicants must upload during the account opening process. Defining these types makes sure that the document labels referenced in your decision matrices exactly match the records, preventing upload errors.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182828e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182828e71 ">To set up Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182828e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182828e71 ">To configure qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182828e71 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182828e71 ">To run the qualification rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182828e71 ">
              <p>Product Discovery User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Document Types**.
2. Click **New**.
3. Enter a name for the document type. For example, enter Annual\_Statement, Cash\_Flow\_Statement, Driving\_License, or Passport.
4. Select the document category that applies to your business deposit account product.
5. Save your changes.
6. Repeat these steps for each document type your applicants are required to upload.

The document types are now available to reference in the document decision matrices.