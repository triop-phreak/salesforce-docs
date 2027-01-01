---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e52c28239f147901bc363b61286c023b68f0c83a6b00c4bbd97ad13170a37613
title: DocGenInd DocuSign Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_docgenind_docusign_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_docusign_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6032b6dcb7b90f0660f30038bf304eb9191ab876dfa78855de011984a8dc363
description: Allows users to perform e-signature functions. For example, you can send a contract document for e-signature.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# DocGenInd DocuSign Runtime All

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12979e34">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12979e39">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Document</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript Compiled Definition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript Element</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d12979e39 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Apex Class
    
    - vlocity\_cmt.BusinessProcessDisplayController
    - vlocity\_cmt.ComponentController
    - vlocity\_cmt.NewportUtilities
    - vlocity\_cmt.OmniscriptDesignerController
    - vlocity\_cmt.PlatformObjectMappings
- Visualforce Page
    
    - vlocity\_cmt.CustomLabelTranslation
    - vlocity\_cmt.OmniLwcDesignerTinyMceEditor
    - vlocity\_cmt.OmniscriptHome
    - vlocity\_cmt.OmniscriptLwcPreviewPage