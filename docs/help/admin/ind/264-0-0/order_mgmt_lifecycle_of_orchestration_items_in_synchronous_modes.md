---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afd79208b3000ce80787c959795eca70fc620b7d582b77266e8dd9889f5bf7d6
title: Order Fulfillment States
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_lifecycle_of_orchestration_items_in_synchronous_modes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_lifecycle_of_orchestration_items_in_synchronous_modes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54d798c1f7b749f1b3fc9af561cf1d9c330fc4f791a45b4234eb52769202b090
description: As an order progresses, the Fulfillment Status field updates to let you know what's happening. The values that appear in that field depend on how your org is set up.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Fulfillment States

As an order progresses, the Fulfillment Status field updates to let you know what's happening. The values that appear in that field depend on how your org is set up.

## Synchronous Mode

Most orgs are set up to use Synchronous mode, meaning that decomposition and orchestration plan composition happen in the same transaction. If you haven't changed the `OrderSubmitMode` custom setting from **Synchronous**, then the following states apply to your org.

- **Draft**: The order has been created, but not submitted
- **In Progress**: The order has been submitted to Industries OM, and hasn't failed.
- **Decomposed** (only if the order has been submitted as Decomposition Only): This state replaces the In Progress state for orders that are submitted as Decompose Only. Orders remain in this state until a further call changes it.
- **Activated**: The orchestration plan has been completed.
- **Superseded**: An order has been superseded by an amendment to that order.
- **Rejected**: The order has been submitted to Industries OM, but has failed for some reason. For example, an amendment to an order was submitted after the point of no return.

## Asynchronous (Queueing) Mode

If you've optimized your org for large orders, then you might have changed the `OrderSubmitMode` custom setting to Queueing. In that case, the following states apply to your org.

- **Draft**: The order has been created, but not submitted
- **Submitted**: The order has been submitted to Industries OM, but hasn't been decomposed.
- **Decomposed** (only if the order has been submitted as Decomposition Only): This state replaces the Submitted state for orders that are submitted as Decompose Only. Orders remain in this state until a further call changes the state.
- **Submitted for Fulfillment**: The order has been decomposed.
- **In Progress**: The orchestration plan has been composed.
- **Activated**: The orchestration plan has been completed.
- **Superseded**: An order has been superseded by an amendment to that order.
- **Rejected**: The order has been submitted to Industries OM, but has failed for some reason. For example, an amendment to an order was submitted after the point of no return.