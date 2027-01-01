---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dd97af2e32e2c7098acd321ec57716c5106b73d3df93961066cfe46686a978e
title: Location Usage Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_loc_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_loc_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08fdd1bd2af57e880bb51986a9b4907a4810eafb67bdf57bf080449ac86cf524
description: Define your inventory model directly at the location level to manage your IT Asset Management (ITAM) framework. A centralized location model ensures consistent data logic for all stored items. This centralized approach simplifies inventory transfers, reduces configuration maintenance, and prevents user errors.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Location Usage Types

Define your inventory model directly at the location level to manage your IT Asset Management (ITAM) framework. A centralized location model ensures consistent data logic for all stored items. This centralized approach simplifies inventory transfers, reduces configuration maintenance, and prevents user errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Inventory Models

The **Location Usage Type** governs inventory rollups, product transfers, and system behaviors.

  
| Location Usage Type | Use Case | Inventory Behavior |
| --- | --- | --- |
| **Asset-Based** | Track deployable hardware at IT service locations. | The system automatically derives product item quantities from underlying asset records. Fields are read-only. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Serialized product tracking is the default system behavior.

## Default Asset Status Mappings

In an asset-based location, the system derives product item quantities from the underlying asset records. Predefined asset statuses map to a status category and an inventory quantity rollup. You can't change these default asset status mappings.

## Select a Location Usage Type

When you align data tracking with operational workflows, selecting a specific tracking model provides distinct operational benefits.

- **Consistent Data Logic**: Defining the tracking model at the location level ensures uniform system logic. This centralized architecture reduces your overall configuration footprint.
- **Granular Visibility**: Asset-based locations track aggregate quantity metrics on the product item record in real time. Instantly view assets on hand, in transit, allocated, on hold, or damaged.
- **Transfer Integrity**: Validation rules prevent data mismatches across sites. Product transfers complete successfully when source and destination locations share tracking logic.

## Special Handling for Consumables

The **Location Usage Type** applies exclusively to serialized products and assets. Non-serialized products maintain default inventory behaviors.

- **Backward Compatibility**: Non-serialized consumable items track standard metrics regardless of location settings.
- **Reduced Overhead**: Consumable products don’t separate asset and serialized models. This architectural distinction prevents downstream workflow disruptions.

## Mixed-Use Sites

Physical facilities often store both deployable IT assets and general technician parts. Defining your tracking model at the location level ensures clean data separation between departments. This choice eliminates complex configuration tracking at the individual product level.

## Considerations for Location Usage Types

To prevent system errors and data corruption, review these critical rules before you update a location:

- **Inventory Rule**: Designate a stockroom or storage site as an inventory location before you run asset transactions.
- **Field Restrictions**: The system locks the **Location Usage Type** after a product item links to that location. To modify tracking logic, remove all associated product items first.