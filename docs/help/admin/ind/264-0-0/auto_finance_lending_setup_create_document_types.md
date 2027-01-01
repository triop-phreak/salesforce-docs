---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7388bdf617ae5429c7b855726680ea5f924ad3ec6859761a363817e185a00b5
title: Create Document Types for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c8f4e8608c306233280eb2b4acb51b334a6751b4ad28b07bb0e5265fb6baf36
description: During the lending intake process, applicants submit various documents for verification and for assessment by the underwriters. Organize these documents by creating document types and categories. For example, associate the document types Driving License with the Proof of Address category, or associate the document types Bank Statements and Salary Slips with the Proof of Income document category.
products:
  - Automotive
release: "264"
---
# Create Document Types for Vehicle and Asset Lending

During the lending intake process, applicants submit various documents for verification and for assessment by the underwriters. Organize these documents by creating document types and categories. For example, associate the document types Driving License with the Proof of Address category, or associate the document types Bank Statements and Salary Slips with the Proof of Income document category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135200e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135200e63 ">To create document types and categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135200e63 ">
              <p>System Administrator profile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">User license to access the Document Checklist features user permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create document categories.
    1. From Setup, in the Quick Find box, enter Document Category, and then select **Document Category**.
    2. Click **New Document Category**.
    3. Enter a label for the document category.
        
        For example, Proof of Address.
    4. The API name is automatically filled based on the label and can be customized.
        
        Make sure that each document category has a unique API name.
    5. Enter a description for the document category.
    6. Save your changes.
    7. Repeat the steps to create other categories such as Proof of Income, Proof of Employment, or Photographs.
2. Create document types.
    1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
    2. Click **New Document Type**.
    3. Enter a label for the document type.
        
        For example, National Identity Card.
    4. The API name is automatically filled based on the label and can be customized.
        
        Make sure that each document category has a unique API name.
    5. Make sure that the **Is Active** checkbox is selected.
    6. Enter a description for the document type.
    7. Save your changes.
    8. Repeat the steps to create other categories such as Driving License, Bank Statements, and Passport.