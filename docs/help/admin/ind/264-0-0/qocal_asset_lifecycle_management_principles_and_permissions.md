---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abb2f686951f6d995df7a7c8ef713e19dcaca15639202fb63b6384f9b42ce6a4
title: Asset Lifecycle Management Principles and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_asset_lifecycle_management_principles_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_asset_lifecycle_management_principles_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b390cabb0095683be4e9450070fbe2681c92641a5c6eb4d94aa9d6d25e6251b8
description: Learn more about key terms and the permissions necessary to use Asset Lifecycle Management.
products:
  - Revenue Cloud
release: "264"
---
# Asset Lifecycle Management Principles and Permissions

Learn more about key terms and the permissions necessary to use Asset Lifecycle Management.

## Asset Lifecycle Management Principles

To use asset management, understand the crucial designs, data structures, and interactions that govern the system. Understand these terms that help users successfully use Asset Management features.

Assetization

After completing quote or order changes for an amendment, renewal, or cancellation, update your assets by using a flow to reflect the lifecycle changes.

Asset State Periods (ASPs)

ASPs represent the state of an asset over a period. Changes to assets create accurate asset state periods to provide parity for complex global subscription management.

Data Integrity and Audits

The transaction system maintains a complete and accurate history of all transactions through a ledger-style approach. Asset-level audit trails track all rate and grant modifications.

Last In First Out (LIFO)

If an asset consists of multiple prior sales transactions, use the LIFO strategy to compute the quote line item’s total price for negative quantities.

Managed Asset Viewer

A component added to the Account or Contract page layout that helps users to view and manage the asset lifecycle.

Future-Dated Changes

After completing quote or order changes for an amendment, renewal, or cancellation, update your assets by using a flow to reflect the lifecycle changes.

Rollback

A feature used to reverse the most recent future-dated amendment or renewal to restore an asset to its original state.

Proration

The transaction system automatically recalculates and prorates grants for usage-based products based on the asset's actual lifecycle during amendments or cancellations.

## Asset Lifecycle Permissions

Before you begin managing assets, make sure that you have the necessary user permissions to perform successful feature adoption.

Assign user permissions based on the specific lifecycle task that you perform.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78452e132">task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78452e135">User Permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e132 ">View Assets</td>

            <td data-label="User Permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e135 ">Read, Create, Edit, and Delete access on Assets to manage assets and use the Managed
              Asset Viewer component.</td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e132 ">Amend Assets</td>

            <td data-label="User Permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e135 ">
              <p>InitiateAmendment API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona
                permissions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e132 ">Renew Assets</td>

            <td data-label="User Permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e135 ">
              <p>InitiateRenewal API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona permissions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e132 ">Cancel Assets</td>

            <td data-label="User Permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e135 ">
              <p>InitiateCancellation API permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona permissions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e132 ">Time Zone Precision</td>

            <td data-label="User Permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78452e135 ">To specify time precision on quotes, users need <strong class="uicontrol">Create on
                Quotes</strong> and the <strong class="uicontrol">PlaceOrder API</strong> permission set for orders. </td>

          </tr>
        </tbody>
      </table>