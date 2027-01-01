---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34d849f66cdeb0a1858e94e0ad4f551ae885e5fc2913ea01e8093fe32ca03321
title: View and Edit Orders in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_view_and_edit_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_view_and_edit_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d363cbe344aa86da87b2cda5307a61649d4c95c1b596cf39286b542a2b00111
description: The order page lists product and pricing details. Use this workspace to add, remove, and manage products within your transactions.
products:
  - Revenue Cloud
release: "264"
---
# View and Edit Orders in Revenue Cloud

The order page lists product and pricing details. Use this workspace to add, remove, and manage products within your transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161425e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">To view and edit orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">Read and Edit on orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">To configure products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">Product Catalog Management Viewer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">To price products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">Price and Tax Calculation for Quoting permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">To activate orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">Activate Orders app permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">To enter decimal quantities for order products and view unit of measure
              fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161425e71 ">DecimalQuantityRuntime permission set</td>

          </tr>
        </tbody>
      </table>

## Add Products

Select a price book and add products to an order to begin the pricing process. Associate all products in a transaction—including child products—with the same price book to ensure consistent and accurate pricing.

![The order page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_order_page_with_add_assets_button.png)

1. Establish a price book when you first add products via the search field or catalog.
2. Find and add products by using one of these methods:
    - Click **Browse Catalogs** to find, configure, and add products from specific catalogs.
    - Use the Add Product search field to locate and add items quickly.
    - Select **Add Assets** to include existing assets for initial sale orders.
3. Review product names and catalogs that add items as unsaved transient lines. You can’t edit the items until you save your changes.
4. Save the order to create order products and their related attribute records.
    - Transaction Management copies attribute values to subsequent stages, such as when an order is assetized.
    - If a catalog admin turns off product attributes after this step, existing order product attributes remain unchanged.

## Customize the Order Products Section

Modify the Order Products section to improve navigation before editing transactions.

1. Keep the Product Name or other fields visible while scrolling by clicking **Freeze up to this Column** on a specific field.
2. Show the filter row to search columns in large transactions or hide it to at no additional cost up vertical space.

## Edit Transactions

Update product attributes and configurations directly within the Order Products section on the Lines tab.

1. Avoid editing the Net Unit Price, Net Total Price, Total Adjustment Amount, or Pricing Term Count fields if Salesforce Pricing is active.
2. Update line items.
    1. Click an attribute cell to change its value and save.
    2. To perform bulk updates, select multiple items, click the attribute on one item, and save.
    3. Use the Sales Transaction Line Editor for bulk actions on both line items and groups.
    4. Wait for the system to finish its tax calculation before changing the order.
    5. Save changes promptly to avoid losing edits from a page reload or an expired session.
3. Enter decimal quantities.
    - Enter decimal values only if a product has an associated unit of measure.
    - Transaction Management rounds values based on the record's scale and rounding method.
    - The editor shows two decimal places, but the system stores the exact scale specified.
    - View the full decimal value by clicking the quantity cell or opening the side panel.
4. Open the Order Product page from the related list to delete the current discount value if the editor prevents switching between percentage and amount. Then, enter the new value and type directly in the line editor.
5. Manage lookups and renewals.
    - Click lookup fields like Legal Entity to search for records or create ones directly in the editor.
    - Select Automatically Renew for Term-Defined products; this status copies to assets upon assetization.

## Filter and Group Lines

1. Expand the dropdown arrow on the top row to filter multiple columns and isolate parent line items, as the system excludes child items from results.
2. Build a hierarchical structure with up to five levels of line items and nested groups to show financial subtotals for every level.
    - Manual - Click **Add Group** to organize items. Move items by using Move Selected Items. Use the load more if a target group isn’t visible.
    - Automatic - Select **Group By** on a column in the Transaction Line Editor to organize items. The Sales Transaction Line Editor and Formula fields don’t support this option.
    - Sequence - Define the order by using the Sort Order field on the Order Product Groups related list. Groups without a value appear at the end, sorted by creation date.

## Calculate and View Prices

1. Update prices after making edits by clicking **Save** to price the order.
2. Turn on **Instant Pricing** to recalculate price-impacting changes immediately, noting that the feature turns off automatically upon page reload or session expiry.
3. Refresh the entire transaction by clicking **Reprice All**, or use **Refresh Prices** when a warning message appears.
4. Project tax for the transaction by clicking **Estimate Taxes**.
5. Hover over the Net Unit Price to see the price waterfall, which shows adjustments for bundles, tiers, attributes, derived prices, and contract prices.
6. Hover over the Total Price to see the bundle parent price, the sum of line items, and the bundle subtotal.

#### See Also

- [Transaction Management Limits](https://help.salesforce.com/s/articleView?id=ind.qocal_limits.htm&release=264.0.0&type=5 "Review the record, attribute, and bundle limits for Transaction Management to make sure that your quotes and orders remain within supported thresholds. Understanding these technical specifics helps you optimize performance and avoid process timeouts during asset lifecycle operations.")