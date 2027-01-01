---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16359b82fa7e58005f7f2dc21d73dfed8eb2d426cecf05a39460c9409dfadffe
title: Base:Runtime:ReadOnly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_base_runtime_readonly_250707.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_base_runtime_readonly_250707.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97a62c2ec43aa5bb659a4b8a1819b3901414a01dec7d67a361eeb9f1f2b3ddc2
description: This permission set provides read-only access to base standard objects such as Account, Asset, Contract, Order, and so on.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Base:Runtime:ReadOnly

This permission set provides read-only access to base standard objects such as Account, Asset, Contract, Order, and so on.

## Object Level Access

Recommended level of access for the objects that are part of the Base:Runtime:ReadOnly permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382710e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d382710e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Vlocity Card</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Vlocity UI Layout</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e40 ">
              <p style="margin-bottom:0;">Vlocity UI Template</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d382710e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users of the Base:Runtime:ReadOnly permission set also have access to Apex classes, custom metadata, applications, system permissions, and so on. Here's the complete list of recommended permissions.

- Apex Pages
    
    - vlocity\_cmt\_\_AllAssetConfiguration
    - vlocity\_cmt\_\_AllAssets
    - vlocity\_cmt\_\_AssetAttributes
    - vlocity\_cmt\_\_AssetConfiguration
    - vlocity\_cmt\_\_AssetsGroupedByContracts
    - vlocity\_cmt\_\_BillingAssetConfiguration
    - vlocity\_cmt\_\_BillingAssets
    - vlocity\_cmt\_\_ServiceAssets
    - vlocity\_cmt\_\_UserCustomLabels
    - vlocity\_cmt.CustomLabelTranslationController