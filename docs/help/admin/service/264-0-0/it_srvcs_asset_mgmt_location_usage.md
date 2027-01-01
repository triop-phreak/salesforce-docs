---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ec65b39ae4810ae6f44d10ed645d1bd0cc8851b1a1e46e82e515da58011a21f
title: Considerations for Location Usage Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_location_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_location_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eef0a05bd670605fd251c66d1e0209ce5d2ee95625a4500fb888cc1f9aaf37b
description: Define the inventory model at the location level to maintain consistent logic and prevent data corruption. Review these rules and validations before managing location usage types.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Considerations for Location Usage Types

Define the inventory model at the location level to maintain consistent logic and prevent data corruption. Review these rules and validations before managing location usage types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Field Immutability

**Usage Type** (**SerializedInvTrackingMethod**) is a one-time configuration.

- Associate **Product Item** or **Serialized Product** records to lock **Usage Type**. After you link records, the field is non-editable.
- Update **Usage Type** by first removing or reallocating all associated **Product Items** to resolve validation errors.
- Verify that location has no existing inventory links before setting tracking methods to avoid configuration errors.

## Product Transfer Restrictions

System validation rules block certain transactions to keep inventory pools separate.

- Transfer products only between locations that share the same **Usage Type**.
- Avoid transfers between mismatched types, such as moving stock from an **Asset-based** location to a **Serialized Product-based** location.

## Consumables (Non-Serialized Products)

**Usage Type** rollup logic excludes non-serialized products.

- Maintain standard consumable behavior regardless of location settings so existing workflows remain undisrupted.
- Calculate inventory counts for consumables without considering whether a location is **Asset-based** or **Serialized Product-based**.
- Reduce admin maintenance for high-volume items like keyboards, mice, or cables that don't require strict inventory models.