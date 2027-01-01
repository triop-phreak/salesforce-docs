---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a093b6db40c29ab79b4a5afced9536bfdfe29894d98e99b624fb5d543e59d027
title: Store Inventory & Pricing Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_specs_store_inv_price.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_store_inv_price.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f75cd8d3a0b2c0f9076d8e594c5fd6ff5f4de3b8c4244493f00d13c9f58efce2
description: The Point of Sale store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store.
products:
  - Commerce
release: "264"
---
# Store Inventory & Pricing Feed

The Point of Sale store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store.

## Feed Specification

The store inventory feed is used for the Find-In-Store feature. On the PDP, a user can opt to see if a product is available in a nearby store.

### Format

The feed formats are CSV (comma-separated), TSV (tab-separated), and PSV (pipe separated).

### Types

- Full Feed - The comprehensive inventory file containing all products available across all stores. The term "full" implies that it encompasses the entire range of products and their quantities in a consolidated manner. Additionally, the Full Feed is an overlay of quantities, providing a complete view of stock levels across all stores.
- Delta Feed - An incremental update feed that specifies changes in product quantities, indicating increases or decreases. This feed is used to update the Full Feed with the latest information regarding product availability.

### Frequency

- Full Feed - Once a month.
- Delta Feed - Once a day to update positions based on prior day transactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The manual upload or scheduled upload feature has an input text field for "Column Names" for providing field names in the column order of the feed file. You must only provide the column names in one way, either in the feed file itself or in the text field. If the column names are provided both in the text field and in the feed file, the column names in the feed file will get indexed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note All feed files should be saved in a UTF-8 (not to be confused with UTF-8 with BOM) format else you receive an error during upload.

### Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179855e113">CMS Field Display Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179855e116">Mandatory</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179855e119">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179855e122">Data Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179855e125">Example Data</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">product_id</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The identifier of the item/product.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">123</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">quantity</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The available quantity in the store. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">1000</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">store_id</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">Yes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The ID of the store where the item is located.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">234</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">store_price</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The store-specific price of the product. This is the primary price that is used
                  for in-store transactions for the current store in the POS app. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">15.99</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">list_price</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">
                  <p>The manufacturer's suggested retail price (MSRP).</p>
                  <div>
                    <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png" alt="Note"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If this value is present in this feed it will overwrite the list price
                          provided in the product feed.</div>
                      </div>
                    </div>
                  </div>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">21.99</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">sales_price</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">
                  <p>The price of the product that is not store-specific. </p>
                  <p style="margin-bottom:0;">To utilize this field, the list_price field is required. Once both are present
                    this value will overwrite the sales prices in the product feed.</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">14.99</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">allocated_quantity</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of items that are allocated towards store fulfillment orders. This
                  will reduce from the availability. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">1</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">clearance_instruction_texts</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The multiple pipe-delimited instructions for clearance items. The ordering must
                  match items in the serial_numbers field.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">display|display</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">floor_demo_quantity</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of items that are on display for product demonstration. This will
                  reduce from the availability. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">7</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">not_for_sale_quantity</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of items that are not for sale. Not for sale quantity will be picked
                  up by any adjustment made. This will reduce from the availability. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">5</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">product_locations_within_store</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The multiple pipe-delimited locations of clearance items. The ordering must
                  match items in the serial_numbers field.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">Aisle1B|Aisle1B</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">quantity_in_transit</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of items that are in transit to the store.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">3</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">quantity_on_hand</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The physical number of items at a store.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">1000</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">quantity_on_order</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of items that are part of a purchase order. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">4</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">returned_items_quantity</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of items that have been returned at the store. Return to vendor
                  quantity will be picked up by any transfers made. This will reduce from the
                  availability. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">6</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">safety_stock_quantity</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The number of safety stock item, which will reduce from the availability. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">Number</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">2</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">serial_number_based_prices</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The multiple pipe-delimited discounted prices of clearance items. The ordering
                  must match items in the serial_numbers field.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">129.00|139.00</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">serial_numbers</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The multiple pipe-delimited serial numbers of the specific product variants
                  that can be sold as clearance items.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">100347721|100347722</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">store_banner</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The store banner text on the app. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">Welcome to the store</td>

              </tr>
              <tr class="">
                <td data-label="CMS Field Display Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e113 ">store_promo_text</td>

                <td data-label="Mandatory" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e116 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e119 ">The store-specific promotion text. </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e122 ">String</td>

                <td data-label="Example Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d179855e125 ">On sale now</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note When running a Store Inventory Delta file, price and inventory are independent of each other. This means that when the price is sent in the file the inventory is not updated. Conversely, when the inventory is sent in the file then the price is not updated.

## Store Price vs Sale Price Settings

There are two settings in CMS that can alter the behavior of the POS app when it comes to the pricing of a product:

- Enrich store pricing to product (storePricing) (**Store Management** | **Store Settings** | **Search**).
- Store price overrides Sale price (**Store Management** | **Store Settings** | **Search**).

### Scenario 1

If Enrich store pricing to product is set to "STORE\_LEVEL" but Store price overrides Sale price is toggled off, the app will only show the store price but does not override the sale price.

As shown in these images, a product has a store price of £33.33 but a sale price of £40. With the above settings implemented, the final price at check out is £40 because even though the store price of £33.33 is shown it doesn't override the sale price of £40.

![A screenshot of the POS showing a sale price overriding the store price.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_store_inv_price_sale_price_override.png)![A screenshot of the POS app showing the override of the store price by the sale price at checkout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_store_inv_price_sale_price_override_checkout.png)

### Scenario 2

If both settings are configured, the app will override the sale price with the store price. If the store price is not available then the sale price will persist instead.

![A screenshot shows the options for pricing in store search settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_store_inv_price_sale_options2.png)

As shown in the image, based on the settings implemented above, the final price at check out is £33.33 because the store price overrides the sale price.

![A screenshot of the POS showing the store price overriding the sale at checkout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_store_inv_price_sale_store_price_override_checkout.png)

## Remove Store-Level Pricing for Specific Stores

If store-level pricing is configured for multiple stores, but you need to remove it for a specific store while keeping it for others, here’s how you can do it:

Example scenario:

- Stores A, B, and C have store-level pricing configured
- You want to remove store-level pricing for Store A and revert it to catalog pricing, while keeping store-level pricing for Stores B and C intact.

Steps to Remove Store-Level Pricing for Store A:

1. Use the Full Store Inventory Feed:
    - Exclude Store A from the full feed
    - This will delete all store-level pricing for Store A, reverting it to catalog pricing
2. Use the Delta Store Inventory Feed:
    
    - Update the Delta Feed for Store A
    - Include catalog prices in the update to overwrite the existing store-level pricing for Store A

## Known Issues & Restrictions

When using this feed, consider:

- Uploading a store inventory full or delta file doesn't update the Inventory Ledger.
- If you see a 504 error while uploading a file, it may indicate that it is too large (e.g., 10mb). Try downsizing your file and upload again.
- In the initial file upload, the required Target Fields (denoted by an asterisk) must be mapped so they can be available as columns. However, they don’t need to have values and just need to line up with the schema.
- If a StorePrice is provided in this feed then there are three prices in the POS app:
    
    - ListPrice (MSRP) - Provided in Product Feed.
    - SalePrice (Discounted price) - Provided in Product Feed.
    - StorePrice (Store level pricing) - Provided in Store Inventory Feed. By default, the lower sale price and store price are offered to the customer as the price of an item. If a brand wants to change this behavior to use store price as the base for store-level pricing (even though higher than the sale price) then the store setting of StorePrice override can be configured to exhibit this behavior.
    
    ![A screenshot shows the option to have store price override sale price.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_specs_store_inv_price_issues.png)