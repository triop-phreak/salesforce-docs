---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3095c9c89e33b941366bdf4ed239c0abe91082c2e6397c08a35727f181bd7cbe
title: Sync Goods Received Notes to Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_sync_grn.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_sync_grn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d60d7201aad2da04b322d27138e2a0d863f831f164696c878f7360b935ef2f4d
description: Replace the manual entry of received goods into warehouse stock with a single automated action.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Sync Goods Received Notes to Inventory

Replace the manual entry of received goods into warehouse stock with a single automated action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1999e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1999e76 ">To sync inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1999e76 ">Goods Received Note Management</td>

          </tr>
        </tbody>
      </table>

Make sure that Inventory Search and Transfer is enabled in Setup.

1. Open a Goods Received Note that is in Approved status.
2. Click the **Update Inventory** button.
    
    A confirmation dialog summarizes the items to be synced.
3. Click **Confirm**.

When you sync a GRN:

- The system prevents syncing if the GRN is in Draft, Pending, or Cancelled status.
- The system automatically calculates Shortage or Excess quantities by comparing the invoice quantity with the physically received quantity.
- The system updates the Quantity on Hand and Quantity Unusable for the corresponding Product Item record.
- For batch-tracked products, the system updates Quantity On Hand and Quantity Unusable for the corresponding Product Batch Item record.
- For serialized products, the system updates the location and status for Serialized Product records linked to the GRN. Serialized products marked as Is Unusable on the GRN item populate the Is Unusable and Unusable Type fields on the Serialized Product record.
- The system creates Product Item Transaction records to track quantity-on-hand changes.
- The system creates Product Item Additional Transaction records to track quantity-unusable changes, with Product Item State set to Unusable and Unusable Quantity Type populated. This automatically creates or updates the corresponding Product Item Quantity Detail record (or Product Batch Item Quantity Detail record for batch-tracked products), which holds the current unusable quantity breakdown by type.
- If the Quantity Received on a PO line item is less than the Ordered Quantity, the status automatically changes to Partially Received. If it meets or exceeds the Ordered Quantity, the status changes to Received.

**Incremental Syncing**

If you find a discrepancy after the initial sync, you can adjust inventory without re-syncing the entire GRN. To perform an incremental sync:

1. Update the applicable record for the correction:
    - Update the Quantity Received or Unusable Quantity on the GRN line item with the corrected value.
    - For unusable quantity breakdowns by type, update the Quantity on the related Goods Received Note Item Unusable Quantity Detail or Goods Received Note Item Product Batch Unusable Quantity Detail records.
    - For serialized products, update Is Unusable and Unusable Type on the related Goods Received Note Item Serialized Product (GRNISP) record.
2. Click **Update Inventory**.

The system calculates the difference using the Last Synced Inventory Received Quantity field on the GRN Item or GRN Item Production Batch record. When unusable quantities are broken down by type, the system also uses the Last Synced Quantity field on the related Unusable Quantity Detail records. For serialized products, the system uses the Last Synced Unusable Type field on the GRN Item Serialized Product record to detect changes to Is Unusable and Unusable Type. The system then adjusts the warehouse stock by that delta (positive or negative).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note After sync, the Quantity Received and Unusable Quantity fields on GRN items become read-only to maintain audit integrity. To make corrections, create adjustment transactions or use inventory count processes.