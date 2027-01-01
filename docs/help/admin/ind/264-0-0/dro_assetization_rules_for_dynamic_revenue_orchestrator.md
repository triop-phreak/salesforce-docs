---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad03d189e3f83058fcdc5eb2499797eea6c4d03e84c4faf781e5fb58ccc7169c
title: Assetization Rules for Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_assetization_rules_for_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_assetization_rules_for_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db458a5b56f0bdebef15ce9435b5096b09ce65021ac41559220c6450bf14ba5a
description: Use Asset Lifecycle Management to create and activate multiple asset-based orders (ABOs) for the same asset across different sales transactions or orders. Maintaining precise assetization rules makes sure that the system applies changes sequentially and prevents data conflicts during the fulfillment process.
products:
  - Revenue Cloud
release: "264"
---
# Assetization Rules for Dynamic Revenue Orchestrator

Use Asset Lifecycle Management to create and activate multiple asset-based orders (ABOs) for the same asset across different sales transactions or orders. Maintaining precise assetization rules makes sure that the system applies changes sequentially and prevents data conflicts during the fulfillment process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Fulfillment Integrity and Asset Changes

Run an invocable action or Apex and add it to the order submit flow to apply exactly one change to an asset at a time. This sequential processing avoids failures during the fulfillment process. When an order item or order action applies to an asset after the invocable action runs, the system prevents the assetization of previously created order items for that asset due to outdated data.

## Asset Verification Details

Load the quote line items or order line items to determine the creation date for each asset related to an order line item. Verify these specific details for each quote line item or order line item.

- Determine if the created date of the quote line item or order item matches the created date of the most recent asset action.
- Determine if the created date of the asset action is more recent than the created date of the quote line item or order item.