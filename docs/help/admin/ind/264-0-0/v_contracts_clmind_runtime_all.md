---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bad04a43e1655a022ac2e9c5576aced36ebd065e814f7858bed857fa9884940
title: CLMInd Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clmind_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd60cfdd1a4f66cb2bf30a79dbc87fa9c3e665bbae16d533ded304a7899e168
description: Allows users to generate contract documents and manage contract lifecycles. For example, you can run contract document generation, version creation, version comparison, and contract document reconciliation.
products:
  - Contract Lifecycle Management
  - Cross Cloud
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107140e34">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107140e39">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Attribute Assignment</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Document Discount Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Document Discount Pricing</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Document Discount</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Document Element</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Document</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Document Section</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Line</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Term</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Type</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Type Setting</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Contract Type Term</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Document Template Section Condition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Document Template Section</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Document</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Plan</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Price Book</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Product</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Time Policy</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Time Plan</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity State Model Version</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rule</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e34 ">
              <p style="margin-bottom:0;">Vlocity State</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d107140e39 ">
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
    - vlocity\_cmt.OmniscriptHome
    - vlocity\_cmt.SessionIdHandler
    - vlocity\_cmt.SessionPage
    - vlocity\_cmt.SideBySideNavigation
    - vlocity\_cmt.TemplateHome