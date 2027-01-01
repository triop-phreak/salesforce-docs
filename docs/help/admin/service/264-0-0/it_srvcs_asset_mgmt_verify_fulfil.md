---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ef30fa4823ef7772cfebde3582fca20a38cdba308fd59a07e2629b9a6b6d517
title: Verify Hardware Fulfillment Dependencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_verify_fulfil.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_verify_fulfil.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b94aec8cd3459844f5772b438ffcfff886fadc73306a8027dfd32662b8e447c
description: Verify logistical requirements for a fulfillment order line item to confirm that items are in stock and ready to pick. Make sure that internal transfers and external procurement batches are complete before physically gathering devices.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Verify Hardware Fulfillment Dependencies

Verify logistical requirements for a fulfillment order line item to confirm that items are in stock and ready to pick. Make sure that internal transfers and external procurement batches are complete before physically gathering devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116247e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116247e72 ">To view and manage fulfillment dependencies</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116247e72 "><strong>Hardware Asset Management - Inventory Manager</strong></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **IT Hardware Asset Management**.
2. Select **Fulfillment Orders**.
3. Select the pending fulfillment order assigned to your location.
4. On the **Related** tab, select **View All** to identify products to pull.
5. Select the item in the **Fulfillment Order Product Number** column.
6. On the Details tab, locate the **Product Transfer** relationship.
    1. Confirm if the line item requires an inventory transfer to bring the item into local stock.
    2. Verify that the product transfer status is Complete before proceeding.
7. Locate the **Product Request Line Item**.
    1. If the **Product Request Line Item** field is populated, the item is being purchased from an external vendor.
    2. Finalize procurement and receive the item into inventory before picking the device.
8. Select **Add Asset** to link a physical device to the line item.