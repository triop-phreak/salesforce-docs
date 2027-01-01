---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3d76b796bd320f8f04e281d0ae826b7e13f4b6053fa3651c3f02b659237a44d
title: Reconciling Contract Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_reconciling_contract_documents_379308.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_reconciling_contract_documents_379308.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 747d329107b5840fb90880957ef49c3311e6b196c9b7c53dc14fb1c6e3123315
description: You can use Vlocity CLM to generate a Microsoft Word document. After that, you can download that document, edit it, send it to others in your organization, and have them edit it as well. When you receive the edited document, you can import the document into Vlocity CLM and reconcile the changed Microsoft Word document with the online contract document. Note that restricted sections are not modified.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Reconciling Contract Documents

You can use Vlocity CLM to generate a Microsoft Word document. After that, you can download that document, edit it, send it to others in your organization, and have them edit it as well. When you receive the edited document, you can import the document into Vlocity CLM and reconcile the changed Microsoft Word document with the online contract document. Note that restricted sections are not modified.

Vlocity CLM creates a new contract document version and attaches the Microsoft Word file to the new version. Vlocity CLM can sync variable information from the changed Microsoft Word document with the Salesforce fields, if those values were changed.

Sections marked as restricted in Vlocity CLM cannot be changed. However, as of this writing, there is no indication in Microsoft Word that a section is restricted. The only way to know that a section is restricted is to pay attention to the reconciliation message. The message includes how many changes there are in the Microsoft Word document and how many changes were implemented. For example, there may be four changes made, but only two implemented. The other two were in a restricted section. It is very important to view the reconciliation details and note the restricted sections that were not changed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

- Server-side document generation isn’t supported with Vlocity CLM operations such as compare, check out to generate or customize, and reconcile.
- Reconciling contract documents isn’t supported for Web templates that run in batch mode.
- Creating Vlocity Web templates using the inbuilt template editor prevents compatibility issues between HTML and Microsoft Word formatting.

To reconcile a contract document:

1. Using the App Launcher, go to **Contracts**.
2. Open the contract with the document.
3. Scroll down to the **Contract Documents** area, and expand it.
4. Expand the contract document version to reconcile.
5. Click **Reconcile Word Doc**.
    
    ![Reconcile Word doc toolbar screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/reconcileworddoc1.png)
    
    You receive a message indicating that Vlocity CLM will create a new version of the contract document.
    
    ![Action button message screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/reconcile_resultactionbutton.png)
6. Click **Choose Word File to Upload**.
7. Find and select the Microsoft Word file, and then click **Open**.
    
    When you import the Microsoft Word document into Vlocity CLM, Vlocity CLM creates a new contract document version and locks it.
    
    For Web templates, Vlocity CLM updates the HTML contract document version with sections from the imported Microsoft Word document. To enable this, you must have the following contract type settings for the **Default Contract Type** set to **Yes**:
    
    - **IncludeWordTrackChangesinReconciliation**
    - **IncludeWordTrackChangesinSectionContent**
    
    For Microsoft Word DOCX templates, Vlocity CLM updates the context sections and clause sections from the imported Microsoft Word document. To enable this, you must complete the setup procedure in [Reconcile Documents for Microsoft Word DOCX Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_reconcile_documents_for_microsoft_word_docx_templates_380737.htm&release=264.0.0&type=5 "To track changes in documents for Microsoft Word DOCX templates, you must configure custom settings, contract type settings, and set up context sections or clause sections.").
    
    When the reconciliation is complete, Vlocity CLM checks in the contract document version. Vlocity CLM converts the contract document version to Microsoft Word, PDF, or both, and attaches it to the current contract document version. In addition, Vlocity CLM attaches the reconciled Microsoft Word document to the contract document version. Vlocity CLM unlocks the contract document version.
    
    ![Action Button Clicked message screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/reconcileactionbuttonmessage.png)
8. To view the reconciled document, click **View Reconciliation Details**.
    
    Vlocity CLM displays which sections were changed and which sections were not. Some sections might be restricted, and you'll see a message for those, "Section was not updated because it is a restricted section." You can select one of the following viewing options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136459e166">
                  <p style="margin-bottom:0;">Option</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136459e171">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136459e166 ">
                  <p style="margin-bottom:0;">View Document</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136459e171 ">
                  <p>View the entire document.</p>
                  <p style="margin-bottom:0;">For Microsoft Word DOCX
                    templates, this means you see all the sections in addition to any part
                    of the document that is not in a section.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136459e166 ">
                  <p style="margin-bottom:0;">View Tracked Sections</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136459e171 ">
                  <p style="margin-bottom:0;">For Microsoft Word DOCX templates only (Web templates do not need
                    this option because everything in the document is in a section). View
                    only the document sections.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d136459e166 ">
                  <p style="margin-bottom:0;">View Reconciliation Details</p>
                </td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136459e171 ">
                  <p style="margin-bottom:0;">View the entire document with section boundaries, and details
                    about which sections have changed.</p>
                </td>
              </tr>
            </tbody>
          </table>
    
    ![Reconciled document example screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/finalreconcileview.png)