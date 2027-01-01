---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94f83a675e8262a26d994dc2986e7ace491e7c6e001f8f5d4e2298830805dfc
title: Release and Submit an Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_releasing_submitting_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_releasing_submitting_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8df5791bb7573d9dbe784e6d38b668896017b1c4d242b445d66714d9848e888b
description: To release an order, from the order header, tap Release.
products:
  - Consumer Goods
release: "264"
---
# Release and Submit an Order

To release an order, from the order header, tap Release.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

If you selected Recalculation Required in an order template, you can choose to recalculate the order automatically before the system releases it. Ensure that you validate these conditions:

- Order is in Initial state.
- Order Calculation Time isn’t empty or has the current date.
- Order Document Transaction Type isn’t equal to Non-Valuated Delivery Note.

You can submit an order for approval only if you selected the value of Release Platform as All in the order template.