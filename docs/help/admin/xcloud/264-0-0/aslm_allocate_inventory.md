---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d17ce705233911d839e569502610f01094f8c92d9ccd974ea3a34f03d550e6ec
title: Allocate Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_allocate_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_allocate_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3d22fac7fb9912472c36c79410ad4fec11a949079fa8c00212cc3e45ea1db14
description: Allocating inventory allows users to soft reserve available stock for a specific demand source. Users can choose between auto allocation or manual allocation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Allocate Inventory

Allocating inventory allows users to soft reserve available stock for a specific demand source. Users can choose between auto allocation or manual allocation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41818e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41818e66 ">To allocate inventory:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41818e66 ">Inventory allocation permission set</td>

          </tr>
        </tbody>
      </table>

For automatic allocation, ensure to [define product fulfillment locations](https://help.salesforce.com/s/articleView?id=xcloud.aslm_define_product_fulfillment_locations.htm&type=5&language=en_US).

1. Open the Order and Work Order record page.
2. In the Inventory Allocation component, select the products to be allocated.
    
    You can allocate inventory either manually or by using auto allocation, depending on your fulfillment needs.
3. To manually allocate inventory:
    1. Click the **Edit** icon on a specific product line.
    2. Select your preferred source locations and respective quantities for allocation.
4. To auto allocate inventory:
    
    1. Click the **Allocate** button.
    2. In the Allocate Inventory modal, select the Destination Location.
    
    The system suggests a source location based on pre-configured Product Fulfillment Locations. If the suggested location is not suitable, you can select another source location. The Destination Location dropdown only shows locations associated with the account on the order or work order.
5. To adjust the suggested quantity for an automatic or manual allocation, click the **Edit** icon. For example, if 20 units are required but you only wish to reserve 15, change the allocation quantity to 15, and click Save.
6. Save your changes to initiate the inventory allocation.

A notification confirms when the allocation is complete. Refresh the component to view the updated status:

- Fully Allocated: The allocated quantity matches the requirement.
- Partially Allocated: The allocated quantity is less than the requirement. For example, 15 allocated out of 20 required.
- Not Allocated: No inventory has been reserved, often due to lack of stock at the source location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note When an allocation is successful, the allocated quantity on the product item increases, and the available quantity decreases. When inventory is deallocated, the allocated quantity decreases and the available quantity increases.