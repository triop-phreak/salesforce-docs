---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05f74154a8f2d316df019a93206e1cecb2566d78d3c37b886c851bd227424af
title: In-Flight Order Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_in_flight_order_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_in_flight_order_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc73d1f2d478438f76ab4a3a91beaa3b555a85c68ccbc0ac35f6f28baccd3bb3
description: Sometimes customers request modifications to their orders after the order is submitted for fulfillment by the sales rep. Modifications can include changing the entire order, specific line items, or even canceling part or all of the order. Changes that happen during fulfillment are called in-flight order changes.
products:
  - Revenue Cloud
release: "264"
---
# In-Flight Order Changes

Sometimes customers request modifications to their orders after the order is submitted for fulfillment by the sales rep. Modifications can include changing the entire order, specific line items, or even canceling part or all of the order. Changes that happen during fulfillment are called in-flight order changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Dynamic Revenue Orchestrator is enabled</td></tr></tbody></table>

Dynamic Revenue Orchestrator (DRO) accepts amended or canceled in-flight orders, decomposes the orders, reconciles changes, updates the orchestration plan, and runs the plan until fulfillment is complete.

## Amending In-Flight Orders

Changes to an ongoing order, such as adjusting the provisioning date, adding order line items, and modifying certain attributes of the order line items, are referred to as in-flight order amendments.

## Canceling In-Flight Orders

Reversing the purchasing decision or requesting to remove certain line items from the order is called canceling in-flight orders.

## Point of No Return (PONR)

In the order fulfillment process, a critical stage is Point of No Return (PONR). This milestone marks the point in the fulfillment of a line item beyond which no amendments or cancellations can be made.

When sales reps change in-flight orders, the system identifies the line items that have reached PONR. Sales reps can then make informed decisions about how to proceed with honoring the customer's request.

- **[Considerations for Changing In-Flight Orders](https://help.salesforce.com/s/articleView?id=ind.dro_considerations_for_changing_in_flight_orders.htm&release=264.0.0&type=5)**  
    When you set up Dynamic Revenue Orchestrator (DRO) for in-flight order changes, it's important to understand exactly how DRO handles those changes.
- **[Configure Inflight Plan Settings for a Fulfillment Step](https://help.salesforce.com/s/articleView?id=ind.dro_configure_inflight_plan_settings.htm&release=264.0.0&type=5)**  
    As part of creating fulfillment steps, you can configure inflight plan settings to handle customer requests to add, amend, cancel, or otherwise change their order before the order is committed by a sales rep.
- **[Point of No Return State Propagation](https://help.salesforce.com/s/articleView?id=ind.dro_point_of_no_return_state_propagation.htm&release=264.0.0&type=5)**  
    After an order item reaches Point of No Return (PONR), you can’t cancel or amend the order. When a PONR-marked fulfillment step transitions to an In Progress status, the PONR state change applies to the related commercial and technical products within the bundle, depending on the product type.
- **[In-Flight Order Change Example](https://help.salesforce.com/s/articleView?id=ind.dro_how_in_flight_order_changes_decompose.htm&release=264.0.0&type=5)**  
    To help fulfillment designers understand how in-flight order changes work, refer to this example scenario.