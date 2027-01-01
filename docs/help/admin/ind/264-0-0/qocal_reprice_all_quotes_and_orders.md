---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbcdcaedd100c5e0b7744dcfce00c0feeb582bfb021ed7954c22fbb66b4ebe03
title: Reprice All for Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_reprice_all_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_reprice_all_quotes_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13bec02810dbb669c71bcc1c8b9e0c3e8eef57e89e7a2f350f168f914ef7db92
description: Refresh and validate prices across an entire transaction by recalculating all quote or order lines.
products:
  - Revenue Cloud
release: "264"
---
# Reprice All for Quotes and Orders

Refresh and validate prices across an entire transaction by recalculating all quote or order lines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

The Reprice All action performs a full repricing of every transaction line, even when no changes exist. This action always runs a full recalculation, regardless of whether you turn on Delta Pricing.

The Reprice All action refreshes only pricing and skips configuration, so product configuration rules are not re-evaluated. To refresh prices and product configurations, use the Refresh Prices action instead.

## Repricing Scenarios

- The Transaction Processing Type (TPT) skipped pricing during the record commitment process.
- Validation errors prevented a successful pricing run.
- Discounts, adjustments, or bundle configurations require a refresh.
- Estimated taxes need calculation (requires the **Add Estimated Tax to Quotes and Orders** setting in Revenue Settings).

## Button Accessibility

Access the Reprice All button within the Transaction Line Editor or the Sales Transaction Line Editor. If the button isn’t visible, use the Lightning App Builder to add it to the interface. See [Configure Action Buttons in Transaction Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_placement_of_action_buttons.htm&language=en_US).

## Accuracy in Usage-Based Quotes

Salesforce maintains the connection between quote line items and usage data through system-generated resource grants. System-generated grants ensure accurate resource quantity negotiations and successful record commitments.

Protect quote data integrity by following these guidelines.

- Avoid manual deletion of usage resource grants for quote line items.
- Acknowledge that manual deletion breaks resource links, which causes record commitment failures and locked resources.
- Restore accidentally deleted grants by clicking **Reprice All** to rebuild the records.
- Contact your Salesforce admin or Customer Support if repricing fails to restore data consistency.