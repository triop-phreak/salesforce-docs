---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d792cfcfcf0a19abe27eb50ad5f90be5d103a6c218f3495d8aa172daa2e1dfbc
title: Transfer Hardware Between Stockrooms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_transfer_hw.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_transfer_hw.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21be329a804e4e794ea1aa0c7bda011ec894e40e5e3d10e090636c7f80c24ba7
description: Transfer hardware between stockrooms by using product transfers to keep inventory counts accurate. Product transfers maintain data integrity by moving assets between locations with the same usage type.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Transfer Hardware Between Stockrooms

Transfer hardware between stockrooms by using product transfers to keep inventory counts accurate. Product transfers maintain data integrity by moving assets between locations with the same usage type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108440e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108440e74 ">To manage product transfers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108440e74 ">Hardware Asset Management - Inventory Manager</td>

          </tr>
        </tbody>
      </table>

- Make sure that both the source and destination locations share the same **Location Usage Type**, such as Asset based. The system blocks transfers between locations with different usage types to maintain data integrity.
- Make sure that you haven't linked the hardware to an active fulfillment order or service request.

1. From the **App Launcher**, find and select **IT Hardware Asset Management**.
2. Select **Product Transfers**.
3. Select **New**.
4. Enter the transfer details:
    
    - **Source Location**: Select the stockroom that the hardware is leaving.
    - **Destination Location**: Select the stockroom receiving the hardware.
5. Add the specific hardware to the transfer:
    1. Go to the **Related** tab and select **New** in the **Product Transfer Line Items** related list.
    2. Select the **Product** and specify the **Quantity**.
    3. Link the specific **Asset** record to the line item.
6. When you're ready to move the hardware, change the **Status** of the **Product Transfer** to **Sent**.
    
    - The asset's **Status** automatically updates to **In Transit**.
    - The **Quantity In Transit** field on the source product item increments, while **Quantity On Hand** remains unchanged at the source until you complete the transfer.
7. After the hardware arrives at the destination stockroom, open the **Product Transfer** record and select **Mark as Received**.
    
    - The asset's **Status** automatically updates to **Available** at the new location.
    - Inventory decrements from the source location and **Quantity On Hand** increments at the destination location.

The **Asset Activity** timeline on the asset record permanently logs the move, providing a complete audit trail of the hardware's location history.