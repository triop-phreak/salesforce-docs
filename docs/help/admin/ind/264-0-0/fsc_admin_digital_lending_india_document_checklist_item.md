---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f6d48aef5c649d727b4c9b1a19624aa50009e4a0ba3afbacb6ebf4ba07f2f38
title: Set Up Document Checklist Items for Loan Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_digital_lending_india_document_checklist_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_digital_lending_india_document_checklist_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cefe3ff081df7b8f9765123debcf33674477040505ada8d1f13a246dec95491f
description: Streamline the document approval process by verifying the documents in the Document Checklist Items against data from Applicant, Application Form, and Party Profile and their related records.
products:
  - Financial Services
release: "264"
---
# Set Up Document Checklist Items for Loan Origination

Streamline the document approval process by verifying the documents in the Document Checklist Items against data from Applicant, Application Form, and Party Profile and their related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69008e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69008e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69008e69 ">
              <p>System Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69008e69 ">To update page layouts.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69008e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR
                Financial Services Cloud Extension OR FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To give your users access to the document checklist items, [assign the document checklist permission set](https://help.salesforce.com/s/articleView?id=ind.admin_enable_dci_permissions.htm&type=5&language=en_US).
2. Update the page layouts of Applicant, Application Form, and Party Profile and their related records.
    
    Add the Document Checklist Items component to the related list section on the page layouts of Applicant, Application Form, and Party Profile and its related records.

#### See Also

- [Document Types and Document Categories Required for Loan Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_document_types_document_categories_required_loan_origination.htm&release=264.0.0&type=5 "During the loan origination process, you must collect various documents from your loan applicants. It’s essential to categorize and organize these documents to ensure a smooth workflow.")