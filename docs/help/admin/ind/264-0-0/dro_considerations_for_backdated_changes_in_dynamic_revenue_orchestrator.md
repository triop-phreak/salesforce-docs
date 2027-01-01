---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b412791b06396c18537c2ceac8324303354aae226003f16dd7596667043be62
title: Considerations for Backdated Changes in Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_considerations_for_backdated_changes_in_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_considerations_for_backdated_changes_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56c216a1c0e276af1e594bddd1487a368009c88f9631e913d2d54fec1dd6bab9
description: Review how Dynamic Revenue Orchestrator (DRO) decomposes and orchestrates backdated amend, renew, and cancel orders and rolls back amend and renew orders. Understand the behavior and constraints when time-awareness isn't turned on.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Backdated Changes in Dynamic Revenue Orchestrator

Review how Dynamic Revenue Orchestrator (DRO) decomposes and orchestrates backdated amend, renew, and cancel orders and rolls back amend and renew orders. Understand the behavior and constraints when time-awareness isn't turned on.

## Backdated Amend, Renew, and Cancel Orders

A backdated order captures a change to an asset that's effective from a past date. When you submit a backdated amend, renew, or cancel order to DRO, DRO updates the Fulfillment Asset (FA) and orchestrates the change. Review these behaviors.

- Decomposition and plan composition for a backdated order are the same as for an order that's effective today. DRO decomposes the order line items, determines the action for each Fulfillment Order Line Item (FOLI), and composes an orchestration plan.
- Orchestration steps run no sooner than today. A step that's based on a past effective date runs as soon as it's in progress, and DRO doesn't flag the step as in jeopardy.
- For a backdated cancel order, a line item-scoped FA is canceled on the effective date. An account-scoped FA is canceled on the effective date only when no related asset is active on that date.
- For a backdated renewal order, DRO reactivates an FA whose related asset expired. To reactivate an expired asset, submit a renewal order that extends the asset's term.

To submit a backdated amend, renew, or cancel order, see [Backdate Asset Transactions](https://help.salesforce.com/s/articleView?id=ind.qocal_backdated_order_amendments.htm&language=en_US). For the requirements and limitations that apply to backdated changes, see [Considerations for Assets with Backdated Changes](https://help.salesforce.com/s/articleView?id=ind.qocal_backdated_order_amendments_important_considerations.htm&language=en_US).

## Behavior When Time-Awareness Isn't Turned On

With time-awareness, DRO evaluates the past, current, and future state of an FA when it determines fulfillment actions. When time-awareness isn't turned on, FAs are time-agnostic and DRO determines fulfillment actions from the current state of the FA only.

- Without time-awareness, a backdated or future-dated change can result in an incorrect action for a fulfillment line. For example, DRO can determine an Add action instead of an Amend action, or a No Change action instead of a Cancel action.
- To decompose and orchestrate backdated amend, renew, and cancel orders correctly, turn on time-awareness. See [Turn On Time-Awareness](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_enable.htm&language=en_US).

## Rollback Orders

You can roll back a backdated or future-dated amendment or renewal. When you submit a rollback order, DRO reverses the change and returns the asset and its related Fulfillment Assets to the state they had before the transaction.

- You can roll back an amendment or renewal order, whether it's backdated or future-dated.
- You can't roll back a cancellation.
- You can't roll back an initial sale, a transfer, or a rollback.
- You can't roll back an amendment or renewal that added or removed a product in a bundle.

For the full list of rollback requirements and limitations, see [Transaction Rollbacks Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_rollback_important_considerations.htm&language=en_US).

## Swap Orders

DRO decomposes and fulfills swap orders that upgrade or downgrade an asset to a different product. DRO doesn't evaluate constraint rules on swap orders, so swap eligibility that's governed by constraint rules isn't enforced during orchestration.