---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da16ec582ab4f09bbd1f2978d5b4be57b786617d2b2e65fbcb886b5ee5143fb6
title: Create Goods Received Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_create_grn.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_create_grn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6efdd2e5a4730f4795e78eb9242433387be410d6ab0859ff8dbc2b76d372f4ea
description: The Goods Received Note (GRN) record acts as the source of truth for what physically arrived at your facility.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Create Goods Received Notes

The Goods Received Note (GRN) record acts as the source of truth for what physically arrived at your facility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d310e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d310e76 ">To create and manage GRNs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d310e76 ">Goods Received Note Management</td>

          </tr>
        </tbody>
      </table>

1. Navigate to a Purchase Order and select the Goods Received Notes related list.
2. Click **New**. Enter the Received Date and select the Received Location (Warehouse).
3. Add GRN items.
    - Non-batched items: Enter the product and the quantity received.
    - Production batches: Link a Production Batch record to the GRN item by creating a Goods Received Note Item Production Batch (GRNIPB) record. The system validates that the Product on the Production Batch record matches the Product selected on the GRN line item. An error occurs if they don't match.
    - Serialized products: Link individual Serialized Product records by creating Goods Received Note Item Serialized Product (GRNISP) records to track physical product receipts. When you create a GRN item for a serialized product, set the Received Quantity to 0. The count automatically increases as you link individual serial numbers through the GRNISP entity.
4. **Optional:** To break down unusable quantities by type, do one of these things.
    - For non-batched items, create Goods Received Note Item Unusable Quantity Detail records with Quantity and Unusable Quantity Type.
    - For batch items, create Goods Received Note Item Product Batch Unusable Quantity Detail records with Quantity and Unusable Quantity Type for each batch.
    - For serialized items, set Is Unusable and select Unusable Type directly on the Goods Received Note Item Serialized Product (GRNISP) record for each unusable serial number. Serialized items don't use a separate unusable quantity detail record. The GRNISP record for each unit tracks its own unusable status.
5. Click **Save**.

You can delete a GRN only if its status is Draft.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note Similar to Purchase Orders, GRN records become read-only when you move them to Cancelled or Closed status, except for custom fields and comments.