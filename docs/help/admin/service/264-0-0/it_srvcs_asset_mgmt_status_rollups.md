---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bc98ff436feafc5d6f041f0112f6b588c639d9d1967d7d5dbd1d53f592ff687
title: Asset Status Categories and Quantity Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_status_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_status_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30a82effa0258c1346064535706f30b5d9b2b5a295e38ac0f1b82fdb2fcaee2b
description: Understand how predefined status categories map to asset lifecycle stages and reflect in overall inventory counts.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Asset Status Categories and Quantity Rollups

Understand how predefined status categories map to asset lifecycle stages and reflect in overall inventory counts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

When an asset's status changes, the system automatically logs the transaction and updates the corresponding product item quantity fields.

In the IT Hardware Asset Management data model, status categories serve as structural classifications for an asset's lifecycle stage. These categories map to various dynamic asset status values so that inventory counts automatically reflect real-world changes.

## Understand Status and Category Mapping

- **Status Category**: A fixed, structural classification (such as In Stock or In Use) that defines an item's lifecycle stage.
- **Asset Status**: A customizable status value (such as Available, Reserved, or Pending Repair) that tracks exactly what happens to an asset within that lifecycle stage.

By mapping custom asset status values to fixed status categories, the system translates specialized workflows into predictable backend inventory counts without restricting the organization to rigid default terminology.

## Map Status Categories to Asset Statuses

The system categorizes lifecycle stages as follows:

 
| Status Category | Asset Status |
| --- | --- |
| On Order | On Order |
| In Transit | In Transit |
| In Stock | Available, Reserved, Pending Install, Pending Transfer, Defective, Pending Repair, On Hold, Reclaimed |
| In Use | Assigned, Pending Reclaim, Pending Retirement, Unassigned |
| In Maintenance | In Maintenance |
| Retired | Pending Disposal, Pending Certificate of Disposal, Disposed |
| Missing | Lost, Stolen |

## Inventory Quantity Rollups

Relying on a single total quantity count creates operational challenges. For instance, if an inventory audit includes items already reserved for incoming employees or out for repair, you risk over-promising equipment. This can trigger emergency procurement cycles.

These automated rollups separate inventory into distinct quantity fields. This configuration provides sourcing agents with real-time visibility into availability. It ensures auto-replenishment routines query available stock quantities and tracks asset depreciation in financial reports.

When an asset's status changes, the system automatically updates the corresponding quantity fields for the related product item:

 
| Asset Status | Impacted Quantity Field on Product Item |
| --- | --- |
| Available / Reclaimed | Quantity On Hand |
| Defective | Quantity On Hand, Quantity Damaged |
| In Transit | Quantity In Transit |
| Assigned | Quantity Allocated |
| Reserved | Quantity On Hand, Quantity Allocated |
| On Hold | Quantity On Hand, Quantity On Hold |
| Pending Disposal | Quantity On Hand, Quantity On Hold |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note If your Salesforce admin creates custom asset statuses, map them to these static status categories to maintain continuous data lineage and preserve automated inventory quantity rollups.