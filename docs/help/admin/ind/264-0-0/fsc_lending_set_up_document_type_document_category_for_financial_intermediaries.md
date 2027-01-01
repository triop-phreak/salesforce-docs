---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf8748b58cd55caaf57fb59224083a96226729b742c158e3a773d05864a5e991
title: Set Up Document Category Document Type for Financial Intermediaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_set_up_document_type_document_category_for_financial_intermediaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_set_up_document_type_document_category_for_financial_intermediaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d11968e5da87212d292f477bc7891f6cc9bbc146cc01e1efd71a99dcb615d7e
description: Establish the relationship between financial intermediaries document types and document categories. Associate specific document types with their respective document categories.
products:
  - Financial Services
release: "264"
---
# Set Up Document Category Document Type for Financial Intermediaries

Establish the relationship between financial intermediaries document types and document categories. Associate specific document types with their respective document categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46948e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46948e65 ">To create a document category document type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46948e65 ">
              <p>Digital Lending permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Document Category Document Type**.
2. Click **New Document Category Document Type**.
3. Enter a label for the document type document category.
    
    The API name is automatically filled based on the label. Edit the API name to make sure that each document category document type has a unique API name.
4. Select the document category.
5. Select the document type that you want to relate to the document category.
    
    You can associate a document type with more than one document category.
6. To associate another document type with the same or a different document category, click **Save & New** or to finish, click **Save**.