---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4737ded611c264365e11e6bc8199a76804151ab3ea6689f00e2f0114e87f2bde
title: DocGenInd Design All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_docgenind_design_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_docgenind_design_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3945eb3f920454e1fb14111f8171f65b690ed4efe867ba8746da293bdd3b4e8d
description: Allows users to create and edit document templates. For example, you can configure document clauses and templates.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# DocGenInd Design All

Allows users to create and edit document templates. For example, you can configure document clauses and templates.

## Access Provided by the DocGenInd Design All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the DocGenInd Design All permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

For DocGenInd Design All user profile, add Read and Edit access to **Documents** object under the Standard Object Permissions section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66170e43">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66170e48">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Contract Line</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Document Clause</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Document Template Section Condition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Document Template Section</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Document Token</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Order</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Vlocity DataPack Object</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Bundle</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e43 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d66170e48 ">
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