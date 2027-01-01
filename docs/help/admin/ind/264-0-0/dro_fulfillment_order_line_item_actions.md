---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 723f494125aebc3b35d0f06b9537b2b0e63e7bf351a940ccf006717f8d033d6c
title: Fulfillment Order Line Item Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_fulfillment_order_line_item_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_fulfillment_order_line_item_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 605f3c432bb3bbce427d08d2fb104dc412df1944cc1b1522e11938bfe5f950af
description: When an order is decomposed, each fulfillment order line item gets an action that's derived from the related order line item actions.
products:
  - Revenue Cloud
release: "264"
---
# Fulfillment Order Line Item Actions

When an order is decomposed, each fulfillment order line item gets an action that's derived from the related order line item actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fulfillment Order Line Item Actions

When Dynamic Revenue Orchestrator (DRO) decomposes asset-based orders, it compares the attributes and quantity of the order line items with the attributes and quantity of the related fulfillment asset.

DRO determines and sets the actions on the decomposed fulfillment order line items based on the changes in the attributes and quantity of the order line items.

This table shows how DRO determines fulfillment order line item actions for fulfillment assets that don't use time-awareness (time-agnostic fulfillment assets). For fulfillment assets that use time-awareness, see [How Dynamic Revenue Orchestrator Determines Actions for Time-Aware Assets](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_actions.htm&release=264.0.0&type=5 "When you turn on time-awareness, Dynamic Revenue Orchestrator (DRO) evaluates the state of a Fulfillment Asset (FA) record and its Fulfillment Asset State Period (FASP) records before and after technical assetization, along with any attribute changes. DRO then determines the decomposition action for a given period.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.36659877800407%">
          <col style="width:26.680244399185337%">
          <col style="width:52.953156822810584%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167800e84">Order line item action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167800e87">Fulfillment Order line item action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167800e90">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e84 ">Add</td>

            <td data-label="Fulfillment Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e87 ">Add</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e90 ">DRO sets the value and creates a fulfillment asset after the fulfillment plan
              is completed.</td>

          </tr>
          <tr class="">
            <td data-label="Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e84 ">Amend</td>

            <td data-label="Fulfillment Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e87 ">Amend</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e90 ">
              <p>DRO sets the value when the attribute values or quantity of the order line items
                related to the decomposed fulfillment order line item change.</p>
              <p style="margin-bottom:0;">After the plan is complete, DRO updates the fulfillment asset that's related to
                the fulfillment order line item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e84 ">No Change</td>

            <td data-label="Fulfillment Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e87 ">No Change</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e90 ">DRO sets the value when the attribute values or quantity of the order line
              items that are related to the decomposed fulfillment order line item don’t change.
              There's no change to the fulfillment asset. </td>

          </tr>
          <tr class="">
            <td data-label="Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e84 ">Renew</td>

            <td data-label="Fulfillment Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e87 ">Renew</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e90 ">DRO sets the value when the order line item is submitted to renew the lifecycle
              of a product.</td>

          </tr>
          <tr class="">
            <td data-label="Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e84 ">Cancel</td>

            <td data-label="Fulfillment Order line item action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e87 ">Cancel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d167800e90 ">DRO sets the value only when all order line items related to the fulfillment
              order line item have the Cancel action, even if other uncanceled assets also share
              the fulfillment asset.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

When a fulfillment order line item's action is Cancel, DRO doesn't cancel the fulfillment asset. It deactivates only the specific links to the canceled order line items. See [Fulfillment Assets](https://help.salesforce.com/s/articleView?id=ind.dro_assetization_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5 "After an order is fulfilled, order line items and fulfillment order line items are converted to Salesforce assets.") for how DRO deactivates links and when it marks the fulfillment asset inactive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

During order decomposition, if the enriched fulfillment order line item contains different attribute values and quantity than its fulfillment asset, then DRO sets the fulfillment order line item's action as Amend, irrespective of the action on its related order line item.

Understand order line items. See [Order Line Item Actions](https://help.salesforce.com/s/articleView?id=ind.dro_order_line_item_actions.htm&release=264.0.0&type=5 "When an order is submitted, each line item gets an action, such as Add and Amend. Learn about what these actions mean in Dynamic Revenue Orchestrator.").