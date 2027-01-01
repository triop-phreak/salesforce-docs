---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d95ba972f300224fc7258c9b913e059e01c42ccd7950e5ee407c677acb9577
title: Fulfill Hardware Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_fulfill_hw.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_fulfill_hw.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b0d24858fa838d2ed53af859c4396fe54ce4e5dbbe8b3e558684c8a5d830d3
description: Sourcing items from stockrooms and deploying them to employees tracks fulfillments cleanly. This process uses fulfillment orders to group multiple products from the same location. Combining shipments reduces delivery fees and streamlines inventory auditing.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Fulfill Hardware Requests

Sourcing items from stockrooms and deploying them to employees tracks fulfillments cleanly. This process uses fulfillment orders to group multiple products from the same location. Combining shipments reduces delivery fees and streamlines inventory auditing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74942e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74942e72 ">IT Fulfiller</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74942e72 ">Hardware Asset Management AND Read and Write on Service Requests</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74942e72 ">Inventory Manager</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74942e72 ">Hardware Asset Management AND Read and Write on Fulfillment Orders</td>

          </tr>
        </tbody>
      </table>

Before you begin, verify that the service request is approved.

**How Fulfillment Orders Work**

A fulfillment order manages delivery details for a destination site. Fulfillment order line items track specific components inside that order. Soft reservations protect stock levels instantly, preventing double-booking while your team handles physical routing.

Source Hardware and Initiate Reservations. Identify the best stockroom to fulfill the employee's request and select a reservation method.

1. From the App Launcher, find and select **IT Hardware Asset Management**.
2. Select **Service Requests**.
3. Select an approved service request.
4. Select **Source Product** to open sourcing flow.
5. Select location with the requested asset available.
6. Select reservation type for the requested products:
    - **Reserve Any Asset**: Create a soft reservation to decrease available inventory counts without assigning a specific serialized asset.
    - **Reserve Specific Asset**: Create a hard allocation to select an exact device by serial number or asset tag.
7. Click **Next**.
8. Select **Reserve Asset**.
    
    The system generates fulfillment orders and fulfillment order line items automatically for your location. Sourcing from multiple stockrooms splits requests into separate fulfillment orders.

Fulfill Orders and Select Assets. Fulfill the order at the designated stockroom.

1. From the App Launcher, find and select **IT Hardware Asset Management**.
2. Select **Fulfillment Orders**.
3. Select the pending fulfillment order assigned to your location.
4. On the Related tab, select **View All** to identify products to pull.
5. Check fulfillment order line items for logistics tracking:
    1. If product transfer is linked, wait for the internal shipment to arrive.
    2. If a product request line item is linked, wait for external procurement to complete.
6. Retrieve the device physically and select **Add Asset** on fulfillment order line item.
7. Select device by serial number or asset tag.
8. Select **Save**.
    
    Saving changes converts your soft reservation into a hard allocation. This updates asset status to **Reserved** and logs events in your **Asset Timeline**.

#### See Also

- [Manage Hardware Fulfillment Orders](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_fulfillment.htm&release=264.0.0&type=5 "Coordinate the hardware fulfillment lifecycle to reserve, track, and deploy internal IT assets to employees. Link serialized devices directly to fulfillment orders to establish a clear chain of custody. Maintain a reliable audit trail for all stockroom reservations. Track real-time shipping updates when hardware leaves an inventory location. Automatically update asset statuses throughout deployment.")
- [Fulfillment Orders and Fulfillment Order Line Items](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_fulfill_orders.htm&release=264.0.0&type=5 "Manage delivering devices to employees and track inventory movement with fulfillment orders and fulfillment order line items. These entities group requested products by source location and maintain an audit trail for the fulfillment lifecycle.")
- [Source Requested Hardware](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_source_hw.htm&release=264.0.0&type=5 "Source requested hardware items from inventory locations to fulfill employee requests and maintain accurate inventory records. Reserve assets to secure stock and prevent double-booking while warehouse teams pick devices.")
- [Soft Reservations in Inventory Allocation](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_soft_reserve.htm&release=264.0.0&type=5 "Secure inventory for specific demand sources before picking physical devices off stockroom shelves. Soft reservations immediately decrease the available inventory count by using the Reserve Any Asset flow to prevent double-booking without assigning a specific serialized asset. This automated framework provides granular visibility into inventory states, prevents over-promising, and ensures accurate fulfillment while your team prepares physical devices.")
- [IT Asset and Configuration Item Synchronization](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_track_activity.htm&release=264.0.0&type=5 "Synchronize your IT hardware assets and configuration items to maintain data consistency across tracking environments.")
- [Manage IT Asset Reclaims](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_reclaims_parent.htm&release=264.0.0&type=5 "Track returned devices from employees and automate inventory updates. Standardized return workflows support employee offboarding and hardware refreshes.")