---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bea701d67b33d73ec5233ae783f03a3de35c6d8d261f1bc52b762216dc68a54e
title: Set Up Document Types and Categories for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_set_up_document_types_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_set_up_document_types_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52959426ea2f598e92efac30907487012ca8eb9dde15cc01425d8de677f3a16b
description: Define the types of documents that you collect from applicants, and group related document types into categories, so that you can determine which documents an applicant must upload for a loan product.
products:
  - Financial Services
release: "264"
---
# Set Up Document Types and Categories for Digital Origination for Lending

Define the types of documents that you collect from applicants, and group related document types into categories, so that you can determine which documents an applicant must upload for a loan product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206755e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206755e69 ">To create document types and document categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206755e69 ">
              <p>Digital Lending permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Document Checklist Item</p>
            </td>

          </tr>
        </tbody>
      </table>

In this example, create a document type for a government-issued ID and a document category for proof of identity, and then associate them.

1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
2. Click **New Document Type**.
3. Enter a label for the document type.
    
    For example, Passport.
    
    The API name is automatically filled based on the label and can be customized. Edit the API name to make sure that each document type has a unique API name.
4. Make sure that the Is Active checkbox is selected.
5. Enter a description for the document type, and then click **Save** or **Save & New** to create another document type.
    
    Create a document type for each type of document that you collect from applicants, such as proof of identity, proof of address, and proof of income documents.
6. From Setup, in the Quick Find box, enter Document Category, and then select **Document Category**.
7. Click **New Document Category**.
8. Enter a label for the document category.
    
    For example, Proof of Identity.
9. Enter a description for the document category, and then click **Save** or **New Document Category** to create another document category.
10. From Setup, in the Quick Find box, enter Document Category Document Type, and then select **Document Category Document Type**.
11. Click **New Document Category Document Type**, enter a label, select the document category, and select the document type that you want to associate with it.
    
    You can associate a document type with more than one document category.
12. Click **Save**.

To determine which document types an applicant must upload based on the loan product, applicant type, and level, [create a document upload decision matrix](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_create_document_upload.htm&release=264.0.0&type=5 "Customize a document form that includes the ProductId, ApplicantType, Level, and DocTypeLabel.").

#### See Also

- [_Salesforce Help_: Assign the Document Checklist Item Permission Set](https://help.salesforce.com/s/articleView?id=ind.admin_enable_dci_permissions.htm&type=5&language=en_US)