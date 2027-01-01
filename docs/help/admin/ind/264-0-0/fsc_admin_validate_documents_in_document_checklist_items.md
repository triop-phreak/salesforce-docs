---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba3f955b680af9179807ea8efeca532e4358b157e27c2998aa4d7b33d6eba0c5
title: Validate Documents in Document Checklist Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_validate_documents_in_document_checklist_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_validate_documents_in_document_checklist_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86aeea3fb2a00a6b0753b06c8fe0cc764e25b276d0aea81f5112197265c60375
description: Validate a document in a Document Checklist Item against data from the party profile and its child records. You can validate against multiple object records at a time.
products:
  - Financial Services
release: "264"
---
# Validate Documents in Document Checklist Items

Validate a document in a Document Checklist Item against data from the party profile and its child records. You can validate against multiple object records at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89311e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89311e66 ">To validate documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89311e66 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable the Discovery Framework feature in Salesforce. See [Enable Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_discovery_framework.htm&type=5&language=en_US).
- Enable the Know Your Customer setting. See [Enable Know Your Customer](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&type=5&language=en_US).
- Assign the Document Checklist permission set to give your users access to document checklist items. See [Assign the Document Checklist Permission Set](https://help.salesforce.com/s/articleView?id=ind.admin_enable_dci_permissions.htm&type=5&language=en_US)
- A user's profile must allow create and edit access to the Document Checklist Item Validated Target object.
- The Document Checklist Item's parent object should be either: Party Profile, Applicant, Application Form Product, or Application Form.

Use the Validate Document feature to streamline the end-to-end document approval lifecycle. For example, you can validate that the data in the documents that a respondent uploads after taking an assessment are consistent with the information in their party profile record and any other related records. After you validated the document, update the status of the document to either Approved or Rejected. You can also add validation comments.

1. From the App Launcher, find and select **Document Checklist Items**.
2. From the Document Checklist Items list view, click the Document Checklist Item record that was created for the document that the respondent uploaded when taking the assessment.
3. From the quick actions menu, click **Validate Document**.
    
    You can see a preview of the document that was uploaded and you can select the object and object record that you want to validate the document information against.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can't preview password-protected files.
4. From the Object list, select an object.
    
    You can select only the Party Profile object or any of its child objects.
5. For the selected object, select an object record.
6. Compare the information in the document to the information in the object record.
7. To validate the document against multiple object and object records, compare the information in the document to the information in one object record, then select a different object and object record and compare the document to that record.
8. Click **Next**.
9. Review the summary of object records that were validated against the document in the Document Checklist Item.
10. From the Status list, select the status that you want to assign to the document that you validated.
11. Add any validation comments, if necessary.
12. Save your changes.

After you’ve validated the document, you can view a list of the objects that were validated, the approval history, and more. To view, on the Document Checklist Item record page, click the **Related** tab. The Document Checklist Item Validated Targets and Approval History related lists show the details.

#### See Also

- [Dynamically Identify the Documents to Upload for an Assessment](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_dynamic_document_identification.htm&type=5&language=en_US)