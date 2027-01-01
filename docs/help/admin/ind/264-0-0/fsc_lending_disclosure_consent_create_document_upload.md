---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b096ec851d9140df10ef0368517c7b3bb58c6b8f5557a20db8781a7f5bd3c27
title: Create a Decision Matrix for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_disclosure_consent_create_document_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_disclosure_consent_create_document_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e00df9e47df0b9a1743fb5ea5481a21e690d97b05a906cc2b912d2254d29af
description: Customize a document form that includes the ProductId, ApplicantType, Level, and DocTypeLabel.
products:
  - Financial Services
release: "264"
---
# Create a Decision Matrix for Digital Origination for Lending

Customize a document form that includes the ProductId, ApplicantType, Level, and DocTypeLabel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d268560e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d268560e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d268560e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d268560e69 ">To create decision matrix :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d268560e69 ">
              <p>Rule Engine Designer </p>
              <p>AND </p>
              <p style="margin-bottom:0;">Product Catalog Management Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d268560e69 ">To run decision matrices:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d268560e69 ">
              <p style="margin-bottom:0;">Product Catalog Management Viewer</p>
            </td>

          </tr>
        </tbody>
      </table>

In this example, create a decision matrix that determines which document types an applicant must upload based on the personal loan product and applicant type.

1. From the App Launcher, find and select **Business Rules Engine**.
2. From the navigation bar, select **Lookup Tables**.
3. Click **New**.
4. Click **Decision Matrix**, and then click **Next**.
5. Enter the **Name** LendingDocumentTypes. For Type, select **Standard**, and then click **Save**.
6. Click the **Related** tab.
7. In the Decision Matrix Versions, click **LendingDocumentTypesV1**.
8. Click **Add Column**, add four columns with the following data, and then click **Done**.
    
      
    | Column Header | Header Type | Data Type |
    | --- | --- | --- |
    | productId | Input | Text |
    | applicantType | Input | Text |
    | level | Input | Text |
    | docTypeLabel | Output | Text |
9. From **Setup**, in the Quick Find box, enter Document Type, and then select **Document Type**.
    1. Create a document type, or confirm an existing one.
    2. Save the API name of the document type for later.
10. From the App Launcher, find and select **Business Rules Engine**.
    1. From the navigation bar, select **Lookup Tables**.
    2. Select the decision matrix **LendingDocumentTypes**. In the Decision Matrix Versions, click **LendingDocumentTypes V1**.
11. Click **Add Row**, add a row with the following data, and then click **Done**.
    
       
    | ProductId | ApplicantType | Level | DocTypeLabel |
    | --- | --- | --- | --- |
    | ProductId created in the previous step. | Primary Applicant | ApplicationFormProduct | API name of the document type created in the previous step. |
12. Save and activate the decision matrix.