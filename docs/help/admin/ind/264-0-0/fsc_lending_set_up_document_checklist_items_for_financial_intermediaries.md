---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb9262118e6d22c7629333f0022ae111b1047bd0684d50405829dcded768c13d
title: Set Up Document Checklist Items for Financial Intermediaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_set_up_document_checklist_items_for_financial_intermediaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_set_up_document_checklist_items_for_financial_intermediaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e843166f3a4565773f1c6f7efa5bc7fa77f679e534853273998f786fd970d453
description: Verify the intermediary firm documents in the Document Checklist Items against data from Applicant, Application Form, and Party Profile and their related records.
products:
  - Financial Services
release: "264"
---
# Set Up Document Checklist Items for Financial Intermediaries

Verify the intermediary firm documents in the Document Checklist Items against data from Applicant, Application Form, and Party Profile and their related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121459e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121459e65 ">To create a document type document category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121459e65 ">
              <p>Digital Lending permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To give your users access to the document checklist items, [assign the document checklist permission set](https://help.salesforce.com/s/articleView?id=ind.admin_enable_dci_permissions.htm&language=en_US).
2. Update the page layouts of Applicant, Application Form, and Party Profile and their related records.

Add the Document Checklist Items component to the related list section on the page layouts of Applicant, Application Form, and Party Profile and its related records.