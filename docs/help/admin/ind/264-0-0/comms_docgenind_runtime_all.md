---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fefacf73f78f32e2677c37c40dab22b22f8ab75403115ff00afb423e38a1a61c
title: DocGenInd Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_docgenind_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_docgenind_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2cb5a48ff7e786ae13f05da8d0e1d40b1776d2619f6ec71c187974d03670311
description: Allows users to generate documents. For example, you can create and generate proposal documents.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DocGenInd Runtime All

Allows users to generate documents. For example, you can create and generate proposal documents.

## Access Provided by the DocGenInd Runtime All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the DocGenInd Runtime All permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For DocGenInd Runtime All user profile, add Read and Edit access to **Documents** object under the Standard Object Permissions section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29776e49">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29776e55">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Contract Lines</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Saved OmniScript</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Map Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Vlocity OmniScript Compiled Definition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Vlocity OmniScript Element</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e49 ">
              <p style="margin-bottom:0;">Vlocity OmniScript</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d29776e55 ">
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
    - vlocity\_cmt.OmniScriptDesignerController
    - vlocity\_cmt.PlatformObjectMappings
- Visualforce Page
    
    - vlocity\_cmt.CustomLabelTranslation
    - vlocity\_cmt.DocGenFileUtil
    - vlocity\_cmt.DRMapper
    - vlocity\_cmt.ObjectDocumentCreationDocXTemplate
    - vlocity\_cmt.ObjectDocumentSortSelectedList
    - vlocity\_cmt.OmniLwcCompile
    - vlocity\_cmt.OmniLwcDesignerTinyMceEditor
    - vlocity\_cmt.OmniScriptCompilerVFPage
    - vlocity\_cmt.OmniScriptHome
    - vlocity\_cmt.OmniScriptInstancePage
    - vlocity\_cmt.OmniscriptLwcPreviewPage
    - vlocity\_cmt.OmniScriptPreviewPage