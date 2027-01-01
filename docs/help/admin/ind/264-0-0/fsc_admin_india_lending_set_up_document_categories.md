---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbb2cecad1813d2f826c621cfbf9c7e5fd03bd7a97b4821eb24cde777a9ca272
title: Set Up Document Categories for Loan Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_document_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_document_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c7c1f7a1d662690b81a10dc5999e0f8446ac8893657a28a8685b518d8b372a5
description: Group the loan-related documents into logical categories to make it easier for your users to manage and retrieve related documents quickly.
products:
  - Financial Services
release: "264"
---
# Set Up Document Categories for Loan Origination

Group the loan-related documents into logical categories to make it easier for your users to manage and retrieve related documents quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81960e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81960e69 ">To create document categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81960e69 ">
              <p>System Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Category, and then select **Document Category**.
2. Click **New Document Category**.
3. Enter a label for the document category.
    
    For example, Proof of Address.
    
    The API name is automatically filled based on the label and can be customized. Edit the Api name to make sure that each document category has a unique API name.
4. Enter a description for the document category.
5. To add another document category, click **New Document Category** or to finish, click **Save**.
    
    For the list of document categories that you must create, see [Document Types and Document Categories Required for Loan Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_document_types_document_categories_required_loan_origination.htm&release=264.0.0&type=5 "During the loan origination process, you must collect various documents from your loan applicants. It’s essential to categorize and organize these documents to ensure a smooth workflow.").