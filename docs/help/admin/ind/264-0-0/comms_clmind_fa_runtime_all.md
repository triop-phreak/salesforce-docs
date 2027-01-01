---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe5a1ac7e971908eea0038f6c0096b4a7b576a58efa16c219beaf7170936f31
title: CLMInd FA Runtime All
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_clmind_fa_runtime_all.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_clmind_fa_runtime_all.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcecb4f34bf4f92496a4445f0504f967152d17500390c4f99174d21aa71b22f3
description: Allows users to create and edit frame agreements.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CLMInd FA Runtime All

Allows users to create and edit frame agreements.

## Access Provided by the CLMInd FA Runtime All Sample Permission Set

The table lists the recommended level of access for the objects that are part of the CLMInd FA Runtime All permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Assign the [CPQ Runtime View And Apply Discounts](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_runtime_viewandapplydiscounts_252308.htm&type=5&language=en_US) and [CPQ Runtime CPQ Cart UI](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_runtime_cpqcartui_251912.htm&type=5&language=en_US) permission sets to the user to create frame agreements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145931e54">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145931e60">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Contract Document Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Contract Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read, Edit </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Contract Group</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Contract Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Quote Group</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity OmniScript Compiled Definition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity OmniScript</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity State Model Version</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity State</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rule</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e54 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d145931e60 ">
              <p style="margin-bottom:0;">Read </p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

Apart from the object-level access, users require access to these components.

- Apex Class
    
    - vlocity\_cmt.BaseDisplayController
    - vlocity\_cmt.BusinessProcessDisplayController
    - vlocity\_cmt.VFActionFunctionController
- Visualforce Page
    
    - vlocity\_cmt.ContractActionBar
    - vlocity\_cmt.FrameContractPage
    - vlocity\_cmt.OmniScriptUniversalPage
    - vlocity\_cmt.OpportunityFrameContractPage
    - vlocity\_cmt.OrderFrameContract
    - vlocity\_cmt.QuoteFrameContract