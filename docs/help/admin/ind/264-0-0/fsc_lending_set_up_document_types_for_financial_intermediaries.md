---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cd6545cb4c94fc3c9f2d40dae40a51f86c73919ca9a2d6838749da774670cfa
title: Set Up Document Types for Financial Intermediaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_set_up_document_types_for_financial_intermediaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_set_up_document_types_for_financial_intermediaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74e47ba686db404e8cb6ccf8349e16763a62557723c7095596d43dffb0b54e45
description: Establish a verification framework for your intermediary network by defining document requirements for firm and firm employees. Configure document types to track and validate credentials, such as identification, professional licenses, and financial statements, for regulatory compliance.
products:
  - Financial Services
release: "264"
---
# Set Up Document Types for Financial Intermediaries

Establish a verification framework for your intermediary network by defining document requirements for firm and firm employees. Configure document types to track and validate credentials, such as identification, professional licenses, and financial statements, for regulatory compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217483e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217483e65 ">To create a document type document category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217483e65 ">
              <p>Digital Lending permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

Define the specific types of documents needed from the financial intermediary firms.

1. From Setup, find and select **Document Type**.
2. Click **New Document Type**.
3. Enter a label for the document type.
    
    For example, Driving License. The API name is automatically filled based on the label and can be customized. Edit the API name to make sure that each document type has a unique API name.
4. Make sure that the Is Active checkbox is selected.
5. Enter a description for the document type.
6. To add another document type, click **Save & New** or to finish, click **Save**.
7. Create document types for each type of document that’s required to complete a loan application.
    
    For the list of document types that you must create, see Document Types and Document Categories Required for Financial Intermediaries.