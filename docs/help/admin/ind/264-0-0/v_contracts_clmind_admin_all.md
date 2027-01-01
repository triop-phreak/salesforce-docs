---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b3d69f1de8d4d55e5065830dafa7d6a400856d3a4537c5a809528d8efe1d714
title: CLMInd Admin All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clmind_admin_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clmind_admin_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bdc1709beedd37091edd325369792285a259a11ea4e2fb64bc857709ef387ca
description: Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLMInd Admin All

Allows admin users to monitor, maintain, configure, and manage contract lifecycles. For example, you can set up entities, configure contract clauses, templates, and terms.

## Access Provided by the CLMInd Admin All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the CLMInd Admin All permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e34">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e39">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Account</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Attribute Assignment</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Contract Type</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Contract Type Setting</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Contract Type Term</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Price Book</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Product</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity Card</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity DataPack Object</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity Data Mapper Map Item</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity DocuSign Branding</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity DocuSign Template</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity Omniscript</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity State Model Version</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rule</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity State</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e34 ">
              <p style="margin-bottom:0;">Vlocity UI Template</p>
            </td>
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e39 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>
          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Visualforce Page
    
    - vlocity\_cmt.CardHome
    - vlocity\_cmt.ContractActionBar
    - vlocity\_cmt.ContractDocuSignEnvelope
    - vlocity\_cmt.CustomLabelTranslation
    - vlocity\_cmt.DocuSignCredentialSetup
    - vlocity\_cmt.JSONDownload
    - vlocity\_cmt.OmniscriptHome
    - vlocity\_cmt.ProductContractTermsList