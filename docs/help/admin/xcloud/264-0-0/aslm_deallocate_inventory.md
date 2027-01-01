---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b83e10e5f67855eaf8fe93aa10e1a8f528dcd4848031ded300b1984598d26126
title: Deallocate Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_deallocate_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_deallocate_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20af710cde56369796330bb7ee8bbde5b4dc3e84d0cf728866a8a8e2791b8bdf
description: Deallocating inventory releases previously reserved stock when it is no longer required. This can occur when an order is canceled, modified, or when allocated quantities need to be made available for other demand sources.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Deallocate Inventory

Deallocating inventory releases previously reserved stock when it is no longer required. This can occur when an order is canceled, modified, or when allocated quantities need to be made available for other demand sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37127e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37127e66 ">To deallocate inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37127e66 ">Inventory allocation permission set</td>

          </tr>
        </tbody>
      </table>

1. Select the products in the Inventory Allocation component.
2. Click **Deallocate**.

The system processes the request and updates the status to Not Allocated, releasing the soft reservation.

A notification confirms when the deallocation is complete. Refresh the component to see the updated status.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note Deleting an OrderLineItem or ReturnOrderLineItem does not automatically release allocated inventory. Instead, the system clears the ItemReservationSourceId (sets it to null) and keeps the InventoryItemReservation record. Users must manually cancel reservations before deleting records to free available stock and serialized units.

When an item is fully deallocated at the location level, the InventoryItemReservation record changes to a Canceled state and cannot be reused. Any subsequent reallocation creates a new record. For serialized products, deallocating specific serial numbers changes the child InventoryItemInstanceReservation records to a Canceled state, while the parent InventoryItemReservation record remains Reserved.