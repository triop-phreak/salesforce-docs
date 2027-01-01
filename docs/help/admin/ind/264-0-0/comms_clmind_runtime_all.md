---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ef711a2415ccfdce8720e049fe377502c015b281c107a659a91874974aba74b
title: CLMInd Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_clmind_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_clmind_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22c094f9cbb6d3ca5fb6de03150d6b6c1fd066da74b57d94758fc5e833f697bb
description: Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CLMInd Runtime All

Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.

## Access Provided by the CLM Runtime All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the CLM Runtime All permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d232431e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d232431e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Attribute Assignment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Document Discount Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Document Discount Pricing</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Document Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Document Element</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Document Section</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Line</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Type Setting</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Contract Type Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Document Template Section Condition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Document Template Section</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Plan</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Price Book</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Time Policy</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Time Plan</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Map Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity State Model Version</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rule</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e40 ">
              <p style="margin-bottom:0;">Vlocity State</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d232431e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Apex Class
    
    - vlocity\_cmt.CardCanvasController
    - vlocity\_cmt.ContractDocumentCreationController
    - vlocity\_cmt.ContractDocumentDisplayController
    - vlocity\_cmt.ContractDocumentSectionViewController
    - vlocity\_cmt.DRDataPackRunnerController
    - vlocity\_cmt.TemplateController
- Visualforce Page
    
    - vlocity\_cmt.CardDesignerNew
    - vlocity\_cmt.CardHome
    - vlocity\_cmt.ContractActionBar
    - vlocity\_cmt.ContractDocumentActionBar
    - vlocity\_cmt.ContractDocumentCreation
    - vlocity\_cmt.ContractDocumentEditSections
    - vlocity\_cmt.ContractDocumentEditSectionsInner
    - vlocity\_cmt.ContractDocumentEditSectionsOuter
    - vlocity\_cmt.ContractDocumentEnvelopeReadOnlyList
    - vlocity\_cmt.ContractDocumentNewDisplay
    - vlocity\_cmt.ContractDocumentPdf
    - vlocity\_cmt.ContractDocumentPdf\_NoGeneration
    - vlocity\_cmt.ContractDocumentSectionView
    - vlocity\_cmt.ContractDocumentVersionSections
    - vlocity\_cmt.ContractDocXAutoGenerate
    - vlocity\_cmt.ContractLineItemReadonlyList
    - vlocity\_cmt.ContractProductAttributes
    - vlocity\_cmt.ContractTermRuntime
    - vlocity\_cmt.ContractTermsAttributes
    - vlocity\_cmt.ContractTypeTerm
    - vlocity\_cmt.ContractVersionComparison
    - vlocity\_cmt.ContractVersionDocumentHtml
    - vlocity\_cmt.ContractVersionDocumentPdf
    - vlocity\_cmt.ContractVersionReadonlyList
    - vlocity\_cmt.ContractVersionSectionsUser
    - vlocity\_cmt.CustomLabelTranslation
    - vlocity\_cmt.DocumentGeneration
    - vlocity\_cmt.OmniScriptHome
    - vlocity\_cmt.SessionIdHandler
    - vlocity\_cmt.SessionPage
    - vlocity\_cmt.SideBySideNavigation
    - vlocity\_cmt.TemplateHome