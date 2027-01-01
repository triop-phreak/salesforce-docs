---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99fadaa7a02c075babacc117175e469144ae0efe9c269c19686c70b84c209457
title: DocGenInd DocuSign Runtime All Sample Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_docgenind_docusign_runtime_all_sample_permission_set_365482.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_docusign_runtime_all_sample_permission_set_365482.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f83507d55aa6dec7487bd4f7827badb7125871f592e6be542d27100b7075de7
description: Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# DocGenInd DocuSign Runtime All Sample Permission Set

Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.

## Access Provided by the DocGenInd DocuSign Runtime All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the DocGenInd DocuSign Runtime All permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73742e34">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73742e39">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Document</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript Compiled Definition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript Element</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d73742e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Apex Class
    
    - vlocity\_ins.BusinessProcessDisplayController
    - vlocity\_ins.ComponentController
    - vlocity\_ins.DocGenObjectMappings
    - vlocity\_ins.NewportUtilities
    - vlocity\_ins.OmniscriptDesignerController
    - vlocity\_ins.PlatformObjectMappings
- Visualforce Page
    
    - vlocity\_ins.CustomLabelTranslation
    - vlocity\_ins.DocGenFileUtil
    - vlocity\_ins.DRMapper
    - vlocity\_ins.ObjectDocumentCreationDocXTemplate
    - vlocity\_ins.ObjectDocumentSortSelectedList
    - vlocity\_ins.OmniLwcCompile
    - vlocity\_ins.OmniLwcDesignerTinyMceEditor
    - vlocity\_ins.OmniscriptCompilerVFPage
    - vlocity\_ins.OmniscriptHome
    - vlocity\_ins.OmniscriptInstancePage
    - vlocity\_ins.OmniscriptLwcPreviewPage
    - vlocity\_ins.OmniscriptPreviewPage