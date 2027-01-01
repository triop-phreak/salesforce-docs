---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3fb6e6d420dfd9d4e05f9883252490566f3f2accb7dd071530b227d4a43603e
title: IT Asset Management Key Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_key_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_key_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 036aed6aff88f6475c4a90b917fcbbf15452d71f849532d457c293e6221e0ea2
description: Review IT Hardware Asset Management terminology. Understand these terms to track financial lifecycles, manage inventory, and maintain compliance.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# IT Asset Management Key Terms

Review IT Hardware Asset Management terminology. Understand these terms to track financial lifecycles, manage inventory, and maintain compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

 
| Term | Description |
| --- | --- |
| Asset | A platform record representing a specific, physical instance of a product managed by internal IT, tracking its financial lifecycle, ownership, and maintenance. |
| Asset Timeline and Asset Activity | A transactional logging entity that chronologically captures all significant lifecycle events, such as transfers, shipments, assignments, and disposals, along with field-level changes to provide a holistic audit trail. |
| Certificate of Disposal (CoD) | An official document that the vendor uploads as legal and compliance proof that they securely disposed of or destroyed an asset. |
| Configuration Item (CI) | A digital record representing an IT asset or service's technical, operational, and discovery-driven details within the Configuration Management Database (CMDB). |
| Disposal Order | A header record representing a request to dispose of one or more assets permanently via a specific third-party vendor and method, such as recycle, shred, or donate. |
| Fulfillment Order and Return Order | Objects used to manage the logistics of delivering devices to employees and returning them to a stockroom. These orders replace the internal stockroom-to-stockroom Product Transfer object for employee-facing workflows. |
| Product Item | Captures the inventory of a product at a specific location and breaks down the inventory into individual states. |
| Product Transfer | Use this option when you require an internal stockroom-to-stockroom transfer before fulfilling the fulfillment order line item (FOLI). |
| Product Request Line Item | Use this option when you must purchase the hardware from an external vendor before fulfilling the FOLI. |
| Quantity Allocated | Inventory that your IT fulfillers reserve for a specific demand source but haven't shipped yet. This count increases when asset statuses change to Assigned or Reserved. |
| Quantity Available | Net inventory ready to fulfill new requests, calculated by subtracting blocked or reserved stock from the total on-hand quantity. |
| Quantity Damaged | Inventory containing defective or broken assets that can’t satisfy incoming user requests. |
| Quantity Fulfilled | The total count of assigned physical assets tied to a specific fulfillment line item. |
| Quantity In Transit | Inventory that a supplier or team shipped, but the destination stockroom hasn't received yet. |
| Quantity On Hold | Inventory temporarily withheld from availability, such as reclaimed items awaiting evaluation or assets pending disposal. |
| Quantity On Order | Inventory that an external supplier hasn't yet delivered to your stockroom. |
| Quantity Remaining | The outstanding balance between requested hardware quantities and fulfilled hardware units. |
| Quantity Soft Reserved | Inventory temporarily held to prevent double-booking before warehouse teams pick specific serialized items. |
| Serialized vs. Non-Serialized and Consumable | Serialized products track individual items by unique serial numbers. Non-serialized consumables track total inventory volume at a location. |
| Shipment | Associate records directly with the fulfillment order and fulfillment order line item to track physical delivery logistics and status after you dispatch the hardware. |
| Usage Type | A field on the Location entity used to define how inventory behaves at that site, distinguishing between Field Service locations, which are based on serialized products, and IT Service locations, which are asset based. |