---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88740a15c07138e299c1bff38ea7974511f1141d00c59b99cabf037bf50170d8
title: Advanced Orders for Telesales for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_advanced_orders_for_telesales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_advanced_orders_for_telesales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7431a993333bf3d7b17a20a2fcb0820ed3a4d9f18d43e6a9c280a2a8d66cfe5
description: Lets telesales reps capture high-volume B2B orders through a guided workflow, with automated product qualification and pricing that mirror your backend ERP, so captured orders match final invoices and fulfillment rules.
products:
  - Manufacturing
release: "264"
---
# Advanced Orders for Telesales for Manufacturing

Lets telesales reps capture high-volume B2B orders through a guided workflow, with automated product qualification and pricing that mirror your backend ERP, so captured orders match final invoices and fulfillment rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Use Case

A manufacturer's telesales reps place frequent, large orders for distributor and retail accounts over the phone. Reps manually look up which products each account can buy, key in quantities line by line, and discover pricing or delivery issues only after the order reaches the ERP — driving returns, credits, and fulfillment delays. With Advanced Orders for Telesales, a rep starts an order directly from the customer account in the Service Console for Telesales, sees only the products the account is authorized to buy, and gets ERP-consistent pricing and delivery validation before the order is released.

**Impact:** Give telesales reps one guided screen to capture compliant, correctly priced orders — so the order a rep releases matches what the ERP invoices and fulfills.

## Key Features

With Advanced Orders for Telesales, you standardize how reps capture orders and what they can order:

- Guided order capture: Start an order from a customer account record and automatically bring in commercial context, such as account, order owner, and partner accounts.
- Reusable order specifications: Enforce business rules per order template — valid date windows, allowed orderer types (direct or indirect), required wholesaler fulfillment accounts, and delivery lead-time rules.
- Runtime product qualification: Show reps only the products qualified for their business unit (internal organization unit) at the moment of order capture.
- Assortment-based selection: Restrict or suggest orderable products based on the account's agreed listings (store assortments) or the stock at its supplying warehouse (location assortments).
- Suggested quantities: Prefill line-item quantities from the account's past activated orders within a configurable lookback period.
- Flexible units of measure: Let reps order in cases, pallets, or individual units, with per-package pricing and automatic conversion to base units.
- Delivery date validation: Validate requested delivery dates against minimum and maximum lead times and allowed delivery days before the order is saved.
- Order lifecycle control: Progress orders from Draft to Activated, lock released orders against edits, and queue them for ERP replication, fulfillment, and billing.

To learn how to set up and use Advanced Orders for Telesales, see [Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_for_telesales.htm&type=5&language=en_US).

- **[Set Up Advanced Orders for Telesales in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_advanced_orders_for_telesales.htm&release=264.0.0&type=5)**  
    Advanced Orders for Telesales lets telesales reps capture high-volume B2B orders through a guided workflow, with product qualification, assortments, units of measure, delivery date validation, and pricing that mirror your ERP. Complete these setup tasks in order so that reps can start compliant, correctly priced orders from the customer account.