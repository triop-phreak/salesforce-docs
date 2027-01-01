---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08b2dfc772accdbf7369983b55dd2397f2dac7a5e40a85a5a59e126b85dff0d1
title: Set Up Document Validation Definitions for AI-Powered Document Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_document_validation_set_up_definitions_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_set_up_definitions_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af680b9334b0553e5c8a63513328879790977ddb8f9d49979eb2b49db5d47c51
description: Create definitions to map specific fields in a document to the corresponding fields in a Salesforce record. These definitions establish the criteria for AI comparison.
products:
  - Financial Services
release: "264"
---
# Set Up Document Validation Definitions for AI-Powered Document Validation

Create definitions to map specific fields in a document to the corresponding fields in a Salesforce record. These definitions establish the criteria for AI comparison.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213422e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213422e71 ">To set up Document Validation Definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213422e71 ">
              <p>Financial Services Cloud Comprehensive OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p>Document Checklist Item</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                Architect</p>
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
8. Set up related records to validate your Document Checklist Items.
    
    For example, to verify proof of identity with a Driver's License, add Applicant for the Application Form primary object.
9. Select the primary object to choose the fields shown to users.
10. Select the related object and choose the fields shown to users.
11. Click **Next**.
12. Turn on **AI-Powered Document Validation**.
13. Review the instructions generated and edit them as required.
14. To test the prompts for extracting and validating a document checklist item, click **Test**.
15. Save your changes.