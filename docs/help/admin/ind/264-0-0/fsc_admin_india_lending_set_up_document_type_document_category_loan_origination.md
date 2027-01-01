---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9071cc1c783a1a4d6acf5988f8ea369a9bd98a094292e2a4e365ffa8818586e6
title: Set Up Document Type Document Category for Loan Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_document_type_document_category_loan_origination.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_document_type_document_category_loan_origination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd95f416d4162a1679ce796e68671d61f232d390461a6a15e6f2528b174a658b
description: Establish the relationship between loan-related document types and document categories by linking specific document types with their respective document categories. For example, associate the Aadhaar Card and Driving License document types with the Proof of Address and Proof of Identity document categories. Or associate the Bank Statement and Salary Slip document types with the Proof of Income document category.
products:
  - Financial Services
release: "264"
---
# Set Up Document Type Document Category for Loan Origination

Establish the relationship between loan-related document types and document categories by linking specific document types with their respective document categories. For example, associate the Aadhaar Card and Driving License document types with the Proof of Address and Proof of Identity document categories. Or associate the Bank Statement and Salary Slip document types with the Proof of Income document category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210653e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210653e69 ">To create a document type document category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210653e69 ">
              <p>System Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Category Document Type, then select **Document Category Document Type**.
2. Click **New Document Category Document Type**.
3. Enter a label for the document type document category.
    
    The API name is automatically filled based on the label. Edit the Api name to make sure that each document type document category has a unique API name.
4. Select the document category.
5. Select the document type that you want to associate with the document category.
    
    You can associate a document type with more than one document category.
6. To associate another document type with the same or a different document category, click **Save & New** or to finish, click **Save**.