---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5985ec2e44194306312c837560a9d98594c61f2f2eb739f36fd124bcfbc98bf8
title: Create a Document Validation Definition for Document Checklist Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_document_validation_create_document_validation_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_document_validation_create_document_validation_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8157af0e8a1028d77a4ef505190d8f7805ac8aec02306298d818216da7f38b8
description: Define a multi-level object hierarchy and specify fields for document validation based on document category and type. Configure related records to verify document checklist item data. Define which fields must be validated for a specific document checklist item.
products:
  - Financial Services
release: "264"
---
# Create a Document Validation Definition for Document Checklist Item

Define a multi-level object hierarchy and specify fields for document validation based on document category and type. Configure related records to verify document checklist item data. Define which fields must be validated for a specific document checklist item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204872e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204872e71 ">To create a Document Validation Definition</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204872e71 ">
              <p>Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document
                Checklist Item permission set.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Document Validation Definitions**.
2. Click **New**.
3. Enter a name and developer name.
4. Enter a description.
5. Select the Document Category and Document Type for the document checklist item.
6. Select the primary object that the document checklist item is associated with.
7. Click **Next**.
8. Set up related records to validate your Document Checklist Items. For example, to verify proof of identity with Drivers License, add Applicant for the Application Form primary object.
9. Select the primary object to choose the fields shown to users.
10. Select the related object and choose the fields shown to users.
11. Save your changes.

View the document checklist item to verify the uploaded documents against data in the records. After you validate the document checklist item, update the status and add comments. See [Validate Documents in Document Checklist Items](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_validate_documents_in_document_checklist_items.htm&language=en_US).