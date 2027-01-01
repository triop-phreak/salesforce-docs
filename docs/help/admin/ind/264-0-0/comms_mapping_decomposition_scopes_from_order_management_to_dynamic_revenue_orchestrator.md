---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13d586a2b1605c2cc8856950dd0cbf4293e03852ac3f82e996297ad45106c072
title: Mapping Decomposition Scopes from OM to DRO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_mapping_decomposition_scopes_from_order_management_to_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_mapping_decomposition_scopes_from_order_management_to_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4334019932ed508656c89cb98e511d0289817887f5af9e2a3d4716b332fee5a4
description: Identify the Decomposition Scopes for processing orders when migrating from the Order Management (OM) system to the new Dynamic Revenue Orchestrator (DRO) system.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Mapping Decomposition Scopes from OM to DRO

Identify the Decomposition Scopes for processing orders when migrating from the Order Management (OM) system to the new Dynamic Revenue Orchestrator (DRO) system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Comparison Matrix for OM and DRO">
      <caption>Comparison Matrix for OM and DRO</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Om Decomposition Scale</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Om Scope Description</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">DRO Decomposition Scope during Migration</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">DRO Scope Description</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">The system creates a single downstream product instance for each account, regardless of
            the total number of orders.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Use the Scope as Account</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Each account triggers the creation of only one fulfillment item, regardless of order
            volume.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order Item Scope</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">In Order Management, the system groups all technical products generated from commercial
            decomposition under a single parent Order Product.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No equivalent</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>You can select from three options:</p><a name="comms_mapping_decomposition_scopes_from_order_management_to_dynamic_revenue_orchestrator__ul_vmb_4gh_13c"><!-- --></a>
            <ul id="comms_mapping_decomposition_scopes_from_order_management_to_dynamic_revenue_orchestrator__ul_vmb_4gh_13c">
              <li>
                <p dir="ltr">Order Line Item scope</p>
              </li>

              <li>Bundle scope</li>

              <li>Custom scope</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Relies On Scope</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Reuse Technical assets are across Order Products - where one Order Product relies on
            another Order Product</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No equivalent</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">You must create a customizable scope</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Downstream Order Item Scope</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Each individual order item creates its own fulfillment item. </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order Line Item</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Use Order Line Item scope for DRO</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Top Order Item Scope</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">In multilevel decomposition, the system creates one fulfillment line for multiple
            technical bundles within the same commercial bundle. This logic groups different technical
            parts under their shared parent product.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No equivalent</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Use either of these two options:</p><a name="comms_mapping_decomposition_scopes_from_order_management_to_dynamic_revenue_orchestrator__ul_iw5_1hh_13c"><!-- --></a>
            <ul id="comms_mapping_decomposition_scopes_from_order_management_to_dynamic_revenue_orchestrator__ul_iw5_1hh_13c">
              <li>Bundle scope</li>

              <li>Custom scope</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Order Scope</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Each order generates only one fulfillment line. If you set the scope to order, the
            system prevents the line from becoming a permanent asset.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Order scope</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">No equivalent</td>

        </tr>
      </tbody>
    </table>

New scope in DRO only:

- DRO introduces **Bundle** scope, which creates a downstream product instance for every bundle in an order.
- Custom scope, where you can select grouping criteria or key on-line order items to generate and generate fulfillment lines to proceed.