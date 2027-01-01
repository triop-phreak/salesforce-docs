---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9efa2c746545d9a99da0f43901da7abc8f5379c331292516398cf72af2e48898
title: DocGenInd Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_docgenind_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95844912882fe9ec93805581a331fc4f2d7b3434f17970081fff75b91290a0a4
description: Allows users to generate documents. For example, you can create and generate proposal documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# DocGenInd Runtime All

Allows users to generate documents. For example, you can create and generate proposal documents.

## Access Provided by the DocGenInd Runtime All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the DocGenInd Runtime All permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

For DocGenInd Runtime All user profile, add Read and Edit access to **Documents** object under the Standard Object Permissions section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103423e43">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103423e48">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Contract Lines</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Document</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Order</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Saved Omniscript</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Vlocity Omniscript Compiled Definition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Vlocity Omniscript Element</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e43 ">
              <p style="margin-bottom:0;">Vlocity Omniscript</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d103423e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, the following component access is required.

- Apex Class
    
    - vlocity\_cmt.BusinessProcessDisplayController
    - vlocity\_cmt.ComponentController
    - vlocity\_cmt.DocGenObjectMappings
    - vlocity\_cmt.NewportUtilities
    - vlocity\_cmt.OmniscriptDesignerController
    - vlocity\_cmt.PlatformObjectMappings
- Visualforce Page
    
    - vlocity\_cmt.CustomLabelTranslation
    - vlocity\_cmt.DocGenFileUtil
    - vlocity\_cmt.DRMapper
    - vlocity\_cmt.ObjectDocumentCreationDocXTemplate
    - vlocity\_cmt.ObjectDocumentSortSelectedList
    - vlocity\_cmt.OmniLwcCompile
    - vlocity\_cmt.OmniLwcDesignerTinyMceEditor
    - vlocity\_cmt.OmniscriptCompilerVFPage
    - vlocity\_cmt.OmniscriptHome
    - vlocity\_cmt.OmniscriptInstancePage
    - vlocity\_cmt.OmniscriptLwcPreviewPage
    - vlocity\_cmt.OmniscriptPreviewPage