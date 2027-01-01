---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5089221a11aad747c63e61510873c8092ea0ee83a84c93a6cd125c6cf4e36246
title: Managing Corporate Transfers in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_corporate_transfers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_corporate_transfers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7281cb1b02957bb943ff641045ea35acdfe23981338176ef31f69ddc3c81d773
description: Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences.
products:
  - Commerce
release: "264"
---
# Managing Corporate Transfers in Point of Sale CMS

Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences.

Point of Sale's Corporate Transfer feature is part of [Inventory Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow customers to manage inventory across stores, online, and digital warehouses.") within the Point of Sale (POS) app. Corporate Transfers are initiated in the CMS and sent to the specified store for completion. This is in contrast to [Store-to-Store transfers](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.") that are initiated from the POS app.

## Prerequisites

- Modern POS App Build: 10.3.1 or later
- [Supported POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.")
- Offline Support: no

## Configure Point of Sale CMS Settings for Corporate Transfers

Set up inventory preferences, verify the store's inventory feed is up to date, configure reason codes, and establish a deep link for access within the Point of Sale (POS) app.

### Turning on Store Inventory

Turn on store inventory settings to initiate corporate inventory transfers.

1. In CMS, go to **Store Management > Store Settings > Inventory**.
2. Search for and turn on these settings:
    1. **Enable PredictSpring Inventory Management**
    2. **Has Store Level Inventory**
    3. **Enable Store Inventory Tracking**
3. Save your changes.![The Inventory Section of the Store Settings page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_settings.png)

### Store Inventory Feeds

An accurate and up-to-date inventory count is essential for corporate transfers.

1. Configure Store Inventory Feed Field Mapping by going to **Feeds > Field Mappings > Store Inventory**.
2. Configure and schedule Store Inventory feed by going to **Feeds > Scheduled Upload**. ![The Source Fields section of the Store Inventory page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_feeds.png)

### Reason Codes

[Reason Codes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_codes.htm&release=264.0.0&type=5 "Configure reason codes in Point of Sale (POS) to track the reasons behind actions, such as discounts or inventory adjustments.") are required for corporate transfer cancellations and inventory mismatches.

1. In CMS, go to **Store Management > Reason Codes** and configure:
    1. Select **Corp Cancellation** to configure reason codes related to corporate transfer cancellations in CMS.
    2. Select **Fulfillment Cancellations** to configure reason codes related to corporate transfer cancellations on the POS app.
    3. Select **Shipment Inventory Mismatch** to configure reason codes related to corporate transfer cancellations.
2. Save your changes. ![The Reason Codes section of the Store Management page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_reason_codes.png)

### Turning on Store Inventory

Deep links are needed to access and manage corporate transfers in the POS app.

1. Create a layout or edit an existing one. Go to **Layouts > Layout Pages > Add From Template** to select a preconfigured Corporate Transfer layout. This template includes the deep links mentioned below.
2. Select a cell and select **Deep Link** in the toolbar menu on the right.
3. Go to **Inventory** and configure these deep links:
    1. **Corporate Transfer**: New & Ready to be Packed—List of all corporate transfers for current stores to be packed
    2. **Corporate Transfer**: Packed & Ready to be Shipped—List of all corporate transfers that have been packed but not yet shipped
    3. **Corporate Transfer**: Shipped—List of all corporate transfers that have been fully shipped
    4. **Corporate Transfer**: Canceled—List of all corporate transfers that were canceled
4. Set and save your changes.
5. Verify you've linked the layout in your app configs via [Hamburger Menu](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_hamburger_menu.htm&release=264.0.0&type=5 "Configure a hamburger menu in the POS app to access a wide range of features without cluttering the screen. This setup streamlines navigation, making it easier for users to find and use essential functions quickly.") or [Tab](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customize_nav_bars_pos_app.htm&release=264.0.0&type=5 "Set up the navigation bar, hamburger menu, and tabs within the Point of Sale Point of Sale (POS) app. Control the tab display by selecting visibility options, such as always visible or visible to signed-in users only. Configure app settings like tab color, text color, and icon visibility to create a streamlined user experience."). ![The Select a Deep Link section of the Layouts section in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_enable_deep_links.png)

### Configure PS Tags via Layout

Configure [PS Tags](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag.") to show the total counts of corporate transfers by status.

1. Create a layout or use the existing one.
2. Edit a cell and add these tags:
    1. **:ps\_corporate\_transfers\_ready\_count** - Number of corporate transfers that are new and ready to be packed
    2. **:ps\_corporate\_transfers\_packed\_count** - Number of corporate transfers packed and ready to be shipped
    3. **:ps\_corporate\_transfers\_shipped\_count** - Number of shipped corporate transfers
    4. **:ps\_corporate\_transfers\_canceled\_count** - Number of canceled corporate transfers
3. Set and save your changes.![The PS tags section of the Layout page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_ps_tags.png)

## Create Corporate Transfers in Point of Sale CMS

Initiate and delete corporate transfers in Point of Sale CMS

### Creating a Corporate Transfer

1. Go to **Inventory > Create Corporate Transfer**.
2. Specify the **Origin** and **Destination** stores. The origin store is responsible for picking and packing items, while the destination store receives the transferred goods.
3. Add products and their respective quantities for the transfer. Use the CSV file upload option in the CMS under **Inventory > Store to Store CSV Upload** for transferring large amounts.
4. Select **Create Corp Transfer** in the upper right. ![The Create Store to Store Transfer section of the Inventory Management page in Retail Cloud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_create_transfer.png)

### Canceling Corporate Transfers

1. Go to **Inventory > Transfer Report**.
2. Under Status, select "**New**".
3. Under Transfer Types, select "**Corporate**".
4. Configure the rest of the fields as needed and select Search.
5. Locate the transfer and select **View Details** to the right of it.
6. A window opens with the option to cancel the transfer.![The Transfer Detail window wher you can cancel a transfer in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_cancel_transfer.png)

## Manage Corporate Transfers in the POS App

View, start, and cancel a Corporate Transfer, and prepare and view shipments in the Point of Sale (POS) app.

After a transfer has been created, the origin store can view and initiate the transfer on the POS app. Tap the **Corporate Transfer: New & Ready to be Packed** deep link to show a list of transfers that are new and ready to be packed. After you’ve located the newly created transfer, tap **Pack** to initiate it. On the next screen, you’ll see the transfer details and the items to be transferred.

![The Corporate Store Trasnfer: To be Packed list showing on the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_initiate_cts_pos.png)

For products that aren't serialized, select "**Add this product**" and select the quantity to be packed. If you use the device's camera or an external scanner, the "**Add this product**" option is automatically activated. For serialized products, you won't be able to use the switch. Instead, you'll need to scan the product or tap "**Add this product**" to enter the serial number for each serialized item in a window.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip The product identifiers in each product cell (for example UPC, Color, and Size) can be customized in CMS. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_product_display_labels.htm&release=264.0.0&type=5 "Select which product identifiers can be shown throughout the Point of Sale (POS) app to help confirm the items in an order for a faster and more efficient checkout process.")

![Product Identifiers showing in the POS App for each product to be packed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_pack.png)

### Packing Products for Transfers

After scanning or manually entering items, you can pack a box by tapping **Pack Box**. This creates a box with the selected items, and any remaining items can be packed into subsequent boxes. The counts for "**Requested**", "**Remaining**", and "**Packed**" are updated each time a box has been packed. If a mistake is made in the packing, you can tap **Unpack this box** to redo‌ it. Otherwise, tap **Print packing slip** to print a slip for each box that notes the transfer details and products to be transferred in a box.

![Products showing whether they're to be backed or packed in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_ct_pos_packed.png)

After all products in a transfer have been packed, tap **Complete Packing**. If an item is scanned beyond the quantity specified in the transfer request, the app shows "**Exceeded transfer limit for this product**." The user shall acknowledge this message to proceed.

![An error due to exceeded transfer limits showing in the device's camera in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_scan_error.png)

If an item is scanned for less than the amount needed in the transfer request, a window shows both the amount scanned and the amount still needed. To continue, the user shall select a reason code for the underscanning.

![A message asking the user to verify a reason for inventory mismatch in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_mismatch.png)

After items are packed, the Allocated inventory bucket increases, and the Available inventory bucket decreases automatically.

### Preparing Products for Shipment

Tap the **Corporate Transfer: Packed & Ready to be Shipped** deep link to show a list of transfers that are packed and ready to ship. After you’ve located the newly packed transfer, tap **Ship** to initiate it.

![The Coprprate Transfers screen showing inventory that's partially shipped or to be shipped in the POS app.rt\_pos\_inventory\_cts\_pos\_ship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_pack_ship.png)

On the next screen, you’ll see the transfer details and the boxes to be shipped. Tap **Ship** to the right of a box and you'll be directed to a screen where you can print the packing slip if you haven't done so.

![Inventory calls that have a ship button next to each item that you can select when ready to ship from the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_ship.png)

Tap Shipping Options to add a tracking number or generate a shipment label. Refer to [this article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing.") to learn how to configure and generate shipment labels via Point of Sale's SPI. After a label has been generated, you can select the shipping option as well. For app builds 10.4.1 and later, multiple tracking numbers in a single receiving are supported for corporate transfers.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Using the transfer ID as the tracking number results in an error message being displayed.

![The Shipping Options Window in the POS App, where you can generate a label or add a tracking number to the transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_tracking.png)

Verify that you have filled in the shipping details for all the packed boxes. After you reach the last box, a window shows, giving you the option to either confirm the shipment details or edit them.

![The Complete Shipment window in the POS app, where you can confirm the shipment or edit the shipment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_confirm.png)

After you confirm the details, the status of the transfer updates "**Shipped**," and the transfer isn't editable. If a transfer doesn't have all boxes shipped, the transfer status updates to "**Partially Shipped**."

![The POS App showing items that are partially shipped and those that you still need to ship.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_shipped.png)

### View Shipped Products

Tap the **Corporate Transfer: Shipped** deep link to show a list of transfers that have been shipped. Tap **View** to access the shipping details of a transfer, including transfer information and the number and details of packed boxes.

![The POS app shwoing shipped inventory, which you can click "View" to see.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_view_shipped.png)

### Canceling Transfers

Tap the **Corporate Transfer: Canceled** deep link to show a list of transfers that have been canceled. Transfers can be canceled at any time before they've been shipped. Note, if a transfer has been partially shipped, then it can no longer be canceled.

![The POS app shoing a list of canceled transfers.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_cts_pos_canceled.png)

### Known Issues and Restrictions

- Case pack receiving is not supported at this time.