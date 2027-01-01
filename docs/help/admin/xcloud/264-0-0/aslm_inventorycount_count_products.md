---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29882e3d78e42a88b5549e8b9cb290170875b28f2583cbaa68d9996c52a0fad
title: Perform Inventory Count by Using Salesforce Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorycount_count_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_count_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bc606aec6e8eac597bdecdb0e8984c363e9679aa528e536ad553e2360e7f5cf
description: Inventory auditors can record inventory counts for serialized and non-serialized products at inventory locations by using the Salesforce Field Service mobile app. Quickly capture counts by entering count details or scanning product barcodes. Note the reasons for count discrepancies and key instructions, observations, or contextual details. If you count products in batches, or if the counting is interrupted, save your count progress intermittently and resume your count later.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Perform Inventory Count by Using Salesforce Field Service Mobile App

Inventory auditors can record inventory counts for serialized and non-serialized products at inventory locations by using the Salesforce Field Service mobile app. Quickly capture counts by entering count details or scanning product barcodes. Note the reasons for count discrepancies and key instructions, observations, or contextual details. If you count products in batches, or if the counting is interrupted, save your count progress intermittently and resume your count later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41003e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41003e58 ">To perform inventory counts</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41003e58 ">
              <p>Inventory Count User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Field Service Mobile system permission</p>
            </td>
          </tr>
        </tbody>
      </table>

## Count Non-Serialized Products

Non-serialized products are products that are tracked as members of a group and don't have serial numbers. To capture counts for non-serialized products, enter the quantity of the products at the inventory location.

1. From the Field Service mobile app, open the Inventory Count Assessment tab.
2. To count products at a designated location on a particular planned date, open an inventory count assessment that's assigned to you.
    
    An inventory count assessment groups the product items to be counted by an assignee on a designated location at a particular planned start date.
3. Open the Related tab, and then tap **Inventory Count Product Items**.
    
    A list of inventory count product items appears, where each inventory count product item represents a product to be counted as a part of the assessment.
4. Open the inventory count product item record for the product to be counted.
5. From the Actions pane, tap **Perform Count**.
6. In Actual Quantity, enter the quantity of products that you count at the inventory location, and then tap **Update Count**.
    
    Updating the count replaces the actual quantity value; it doesn't incrementally add values to the actual quantity value. Keep updating the count as you count products at the inventory location.
7. After you count the products, tap **Next**.
8. Review the details of the count.
    
    For blind counts, you can review only the actual quantity of the count. For non-blind counts, you can review the actual quantity, expected quantity, and inventory accuracy for the count.
9. When you complete the count, select **Counting completed**.
10. If necessary, select a discrepancy reason type.
11. To provide additional context, instructions, or key observations, enter a comment.
12. Save your work.
    
    If you didn't complete the count, save your count details and resume the count anytime before the planned end date for the inventory count assessment.

Perform counts for other inventory count product items in the inventory count assessment.

Inventory managers can monitor count progress and captured counts by opening the required inventory count product item records.

## Count Serialized Products

Serialized products are products that are tracked individually and have unique serial numbers. To capture counts for serialized products, you can enter the products' serial numbers or scan their barcodes. You can track the serial number of each counted serialized product.

1. From the Field Service mobile app, open the Inventory Count Assessment tab.
2. To count products at a designed location on a particular planned date, open an inventory count assessment that's assigned to you.
    
    An inventory count assessment groups the product items to be counted by an assignee on a designated location at a particular planned start date.
3. Open the Related tab, and then tap **Inventory Count Product Items**.
    
    A list of inventory count product items appears, where each inventory count product item represents a product to be counted as a part of the assessment.
4. Open the inventory count product item record for the product to be counted.
5. From the Actions pane, tap **Perform Count**.
6. Count products by entering their serial numbers.
    1. In Serial Number, enter the serial number of a serialized product that's related to the product item.
    2. Tap ![Add button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/inventorycount_add.png).
7. Alternatively, count products by scanning their barcodes
    
    1. Tap ![Scan button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/inventorycount_scan.png).
    2. Hold your device steady and scan the barcode.
    3. After the scanner identifies the barcode, tap **Search**.
    4. Review the entered serial number, and tap ![Add button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/asset_service_lifecycle_mgmt/images/inventorycount_add.png).
    
    After you add a serial number, you can view it in the list of serial numbers of counted serialized products.
8. After you count the products, tap **Next**.
9. Review the details of the count.
    
    For blind counts, you can review only the actual quantity of the count. For non-blind counts, you can review the actual quantity, expected quantity, and inventory accuracy for the count.
10. If you complete the count, select **Counting completed**.
11. If necessary, select a discrepancy reason type.
12. To provide additional context, instructions, or key observations, enter a comment.
13. Save your work.
    
    If you didn't complete the count, save your count details and resume the count anytime before the planned end date for the inventory count assessment.

Perform counts for other inventory count product items in the inventory count assessment.

You can view the list of counted serialized products in the Inventory Count Serialized Products related list in the Related tab of an Inventory Count Product Item page.

Inventory managers can monitor count progress and captured counts by opening the required inventory count product item records.