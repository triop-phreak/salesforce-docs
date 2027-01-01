---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67e9c59029bb452007e7faab12fb5e0d68759313be6f84275a90758b8d464fdd
title: Soft Reservations in Inventory Allocation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_soft_reserve.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_soft_reserve.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48b803978356a1446629482ae7af0d8fcc44af6f36e895837d03a55e06a679b6
description: Secure inventory for specific demand sources before picking physical devices off stockroom shelves. Soft reservations immediately decrease the available inventory count by using the Reserve Any Asset flow to prevent double-booking without assigning a specific serialized asset. This automated framework provides granular visibility into inventory states, prevents over-promising, and ensures accurate fulfillment while your team prepares physical devices.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Soft Reservations in Inventory Allocation

Secure inventory for specific demand sources before picking physical devices off stockroom shelves. Soft reservations immediately decrease the available inventory count by using the **Reserve Any Asset** flow to prevent double-booking without assigning a specific serialized asset. This automated framework provides granular visibility into inventory states, prevents over-promising, and ensures accurate fulfillment while your team prepares physical devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Prevent Double-Booking

When an IT fulfiller approves a hardware request, the fulfiller selects **Reserve Any Asset** for a chosen location. Soft reservations immediately decrement a location's available inventory count between the initial request and physical fulfillment. This update prevents other fulfillers from double-booking remaining stock before you pick the physical asset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note A system can show more assets than the actual available quantity. The **Reserve Any Asset** option creates a soft reservation. This reservation decreases available inventory counts to prevent double-booking without allocating a specific physical asset. To reserve a distinct, individually identified asset immediately, select **Reserve Specific Asset** instead.

## Soft Reservation Lifecycle

The soft reservation lifecycle follows these stages:

1. **Sourcing**: Open a service request and review available inventory across stockroom locations.
2. **Soft Reservation**: Select **Reserve Any Asset** for a specific location to trigger a soft reservation instead of selecting a specific serialized asset.
3. **Inventory Update**: The system increments **Quantity Soft Reserved** on the related product item and decrements **Quantity Available**.
4. **Conversion**: Link a specific physical asset to the fulfillment order line item to consume the soft reservation. The asset status updates to **Reserved**, transitioning the inventory to a hard allocation.

## Quantity Available Formula

For asset-based inventory locations, the system evaluates underlying data to determine the net inventory available for new requests:

Quantity Available = Quantity On Hand - (Quantity Soft Reserved + Quantity Allocated + Quantity Damaged + Quantity On Hold)

## Administrative Constraints

To maintain data integrity and a reliable audit trail, soft reservation fields are subject to specific system constraints:

- **Read-Only Fields**: For asset-based locations, quantity tracking fields, including **Quantity Soft Reserved**, derive automatically from underlying asset records or fulfillment orders. These fields are read-only to prevent manual inventory inaccuracies.
- **Full Allocation**: The system doesn’t support partial allocation for a single order line item. If a location lacks inventory for the entire requested quantity, the system returns an error.
- **Automated Reversion**: If you cancel a service request before pickup, the system triggers a deallocation. This process restores the available quantity to the general pool without affecting physical on-hand counts.

#### See Also

- [Set Up Soft Reservations for Inventory](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_setup_soft_rsrv.htm&release=264.0.0&type=5 "Set up soft reservations to reserve inventory for upcoming jobs without immediately deducting stock. Soft reservations help you track planned usage and confirm that items are available when work begins.")
- [Fulfill Hardware Requests Using Soft Reservations](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_soft_reserve_task.htm&release=264.0.0&type=5 "Secure inventory for specific demand sources before picking physical devices from the stockroom shelf. Soft reservations proactively prevent double-booking while giving your inventory managers time to physically fulfill the request.")