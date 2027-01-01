---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a016eb8272785c9a35480f81ccb97084623698f4fe8a84689043a5033497124f
title: DocGenInd Design All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_docgenind_design_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_docgenind_design_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6655bb4d70bdb7b82a49af30e232347bba33482327794ae5d6c21ac4967e5ea
description: Allows users to create and edit document templates. For example, you can configure document clauses and templates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DocGenInd Design All

Allows users to create and edit document templates. For example, you can configure document clauses and templates.

## Access Provided by the DocGenInd Design All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the DocGenInd Design All permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For DocGenInd Design All user profile, add Read and Edit access to **Documents** object under the Standard Object Permissions section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d365198e49">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d365198e55">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Contract Line</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Document Clause</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Document Template Section Condition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Document Template Section</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Document Token</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Vlocity DataPack Object</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e49 ">
              <p style="margin-bottom:0;">Vlocity DataRaptor Map Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d365198e55 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Visualforce Page
    
    - vlocity\_cmt.CustomLabelTranslation
    - vlocity\_cmt.DocClauseList
    - vlocity\_cmt.DocTemplateList
    - vlocity\_cmt.DocumentClause
    - vlocity\_cmt.DocumentTemplate
    - vlocity\_cmt.DRHome
    - vlocity\_cmt.DRMapper
    - vlocity\_cmt.JSONDownload
    - vlocity\_cmt.SideBySideNavigation