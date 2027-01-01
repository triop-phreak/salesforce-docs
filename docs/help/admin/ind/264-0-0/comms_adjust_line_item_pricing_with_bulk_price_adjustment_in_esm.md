---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3daf5f237947c80c55baf83653296f04fea2214b0b2f8bacae4157e1138b4ba7
title: Adjust Line-Item Pricing with Bulk Price Adjustment (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adjust_line_item_pricing_with_bulk_price_adjustment_in_esm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adjust_line_item_pricing_with_bulk_price_adjustment_in_esm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e678191a3951d9a3ed2e8a01feed08cf096fb87ea39d3a80e11cc7d4af26e8d6
description: Use bulk price adjustment when you need to change the price of specific products in your quote without affecting others. Use Standard Selection to adjust selected root products. Use Advanced Selection to target specific child line items in one product hierarchy. This is ideal for complex B2B deals where different products have different negotiated prices.
products:
  - Communications
release: "264"
---
# Adjust Line-Item Pricing with Bulk Price Adjustment (Managed Package)

Use bulk price adjustment when you need to change the price of specific products in your quote without affecting others. Use Standard Selection to adjust selected root products. Use Advanced Selection to target specific child line items in one product hierarchy. This is ideal for complex B2B deals where different products have different negotiated prices.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management.</td></tr></tbody></table>

Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required.

Bulk Adjust Price updates the final price of each selected product. Order-level discounts apply a percentage or amount to the entire quote. Use Bulk Adjust Price when only some products need a different price.

Open **Pricing Controls** from the Summary tab of an Enterprise Quote. In the Summary table, select at least one line item first. If no rows are selected, **Apply Bulk Adjust Price** is unavailable. A banner on the grid shows the number of selected rows.

In the Pricing Controls panel, scroll to Bulk Adjust Price. An alert states that bulk price adjustment applies only to selected line items.

Click **Apply Bulk Adjust Price** to open the Bulk Adjust Price window. The first page of the window asks you to pick a selection mode.

## Choose a selection mode

  
| Selection mode | Use it when | What to select |
| --- | --- | --- |
| Standard Selection | The same adjustment applies to every selected root product | Root products in the Summary table. Optionally include child items of those parent products. |
| Advanced Selection | The adjustment applies only to specific root or child line items in a hierarchy | Line items that belong to the same root product. Set View By to Product Name before you select them. |

- **[Apply Bulk Price Adjustments with Standard Selection](https://help.salesforce.com/s/articleView?id=ind.comms_adjust_line_item_pricing_with_bulk_price_adjustment_in_esm.htm&release=264.0.0&type=5)**  
    Apply the same discount or upcharge to selected root products on an Enterprise Quote. Optionally include child items of those parent products.
- **[Apply Bulk Price Adjustments with Advanced Selection](https://help.salesforce.com/s/articleView?id=ind.comms_adjust_line_item_pricing_with_bulk_price_adjustment_in_esm.htm&release=264.0.0&type=5)**  
    Apply a bulk discount or upcharge to specific root or child quote line items in one product hierarchy. Use Advanced Selection when Standard Selection would change more lines than the deal requires.

## Apply Bulk Price Adjustments with Standard Selection

Apply the same discount or upcharge to selected root products on an Enterprise Quote. Optionally include child items of those parent products.

Use Standard Selection when every selected root product gets the same adjustment. To target specific child line items in a hierarchy, see [Apply Bulk Price Adjustments with Advanced Selection](https://help.salesforce.com/s/articleView?id=ind.comms_adjust_line_item_pricing_with_bulk_price_adjustment_in_esm.htm&release=264.0.0&type=5 "Apply a bulk discount or upcharge to specific root or child quote line items in one product hierarchy. Use Advanced Selection when Standard Selection would change more lines than the deal requires.").

1. From the Enterprise Quote record, go to the **Summary** tab.
2. Select the line items that require price adjustment.
    
    A banner shows the number of rows selected. Apply Bulk Adjust Price is unavailable until at least one line item is selected.
3. Click **Pricing Controls**.
    
    The Pricing Controls panel opens.
4. Scroll to the Bulk Adjust Price section, then click **Apply Bulk Adjust Price**.
    
    The Bulk Adjust Price window opens.
5. Select **Standard Selection**.
6. To apply the adjustment to child items of the selected parent products, select **Add adjustments to the child items of the selected parent products**.
7. Click **Next**.
8. Confirm the selected line item count in the window header.
9. Configure the price adjustment.
    1. Select Absolute Amount or Percentage.
    2. Select Discount or Upcharge.
    3. Enter the adjustment value.
10. Click **Add** to stage the adjustment.
11. Review the adjustment summary at the top of the modal.
12. Save your changes.
    
    The prices update for the selected line items. The Recurring Total and One-Time Total columns in the Summary table show the new prices.

## Apply Bulk Price Adjustments with Advanced Selection

Apply a bulk discount or upcharge to specific root or child quote line items in one product hierarchy. Use Advanced Selection when Standard Selection would change more lines than the deal requires.

Before you open Pricing Controls, set the Summary grid to Product Name and select line items that belong to the same root product.

1. From an Enterprise Quote, go to the **Summary** tab.
2. In the View By dropdown, select **Product Name**.
3. Select the root line items that require a price adjustment.
    
    Select line items that belong to the same root product.
4. Click **Pricing Controls**.
    
    The Pricing Controls panel opens.
5. Scroll to Bulk Adjust Price, then click **Apply Bulk Adjust Price**.
    
    The Bulk Adjust Price window opens.
6. Select **Advanced Selection**, then click **Next**.
7. In the Advanced Selection grid, drill into the root product hierarchy that contains the quote line items to adjust.
8. Select the root or child quote line items to adjust.
    
    Keep the selection under the same root product.
9. Confirm the selection count at the top of the grid.
10. Click **Next**.
11. Confirm the selected line item count in the window header.
12. Configure the adjustment.
    1. Select Absolute Amount or Percentage.
    2. Select Discount or Upcharge.
    3. Enter the adjustment value.
13. Click **Add** to stage the adjustment.
14. Review the adjustment summary at the top of the modal.
15. Save your changes.
    
    The prices update for the selected line items. The Recurring Total and One-Time Total columns in the Summary table show the new prices.