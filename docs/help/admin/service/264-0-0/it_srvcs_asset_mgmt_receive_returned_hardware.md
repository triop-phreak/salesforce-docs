---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f875dbaf7960051ce9efdc19c0faddba4d7ab8a2ab942882db852a100da8082
title: Receive Returned Hardware
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_receive_returned_hardware.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_receive_returned_hardware.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99303584f81510fe0b6de74ee05154783024cfbed059cf643541605745c7b78b
description: Receive serialized hardware at a destination inventory location to complete asset reclamation. Processing incoming returns automatically updates asset lifecycle states, increments inventory counts at the receiving location, and logs an immutable audit trail.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Receive Returned Hardware

Receive serialized hardware at a destination inventory location to complete asset reclamation. Processing incoming returns automatically updates asset lifecycle states, increments inventory counts at the receiving location, and logs an immutable audit trail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80886e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80886e74 ">To manage return orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80886e74 ">Hardware Asset Management Inventory Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **IT Hardware Asset Management**.
2. Select **Return Orders**.
3. Select the incoming return order number.
4. On the Related tab, select each return order line item.
5. Verify the hardware and update fields such as **Quantity Expected** and **Quantity Received** to account for all assets.
6. Save your changes and return to the return order record.
7. From the Details tab, set the status of the return order to **Closed**.
    
    Closing the order triggers updates to your inventory.

- The asset status updates to Reclaimed.
- The **Quantity On Hand** field on the associated product item increments at the destination inventory location.
- The system logs a transaction in the **Asset Activity** ledger to provide a clear audit trail.
- Reclaimed assets temporarily enter an **On Hold** state.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Reclaimed assets remain isolated from active inventory while on hold. Evaluate the physical condition of each asset to determine the next lifecycle transition, such as refurbishing, reassigning, or initiating a hardware disposal order.