---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daa2218af0c9c34a83a08718338e0d553ac0201938bb79a72f77edbccec39c9c
title: Set Up Document Types for Loan Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a761d58291f68c7f67bef6c373243cbf320f27d323beac5d923a1b87445b7a4
description: Define the specific types of documents needed from your loan applicants so that you can ensure consistency across loan applications.
products:
  - Financial Services
release: "264"
---
# Set Up Document Types for Loan Origination

Define the specific types of documents needed from your loan applicants so that you can ensure consistency across loan applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123734e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123734e69 ">To create document types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123734e69 ">
              <p>System Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
2. Click **New Document Type**.
3. Enter a label for the document type.
    
    For example, Aadhaar Card.
    
    The API name is automatically filled based on the label and can be customized. Edit the API name to make sure that each document type has a unique API name.
4. Make sure that the Is Active checkbox is selected.
5. Enter a description for the document type.
6. To add another document type, click **Save & New** or to finish, click **Save**.
    
    Create document types for each type of document that’s required to complete a loan application. For the list of document types that you must create, see [Document Types and Document Categories Required for Loan Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_document_types_document_categories_required_loan_origination.htm&release=264.0.0&type=5 "During the loan origination process, you must collect various documents from your loan applicants. It’s essential to categorize and organize these documents to ensure a smooth workflow.").