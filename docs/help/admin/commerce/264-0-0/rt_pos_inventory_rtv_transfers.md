---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0de818de9e5a2ef92d54553b2f8d6ce43025a32f6b212fb13391b7070cbef220
title: Manage Return to Vendor Transfers in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_rtv_transfers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655e8bcd2b9b9339a277542d576043026a22eaebc98358be3165e746f3438f61
description: Facilitate the movement of merchandise from a store back to either a vendor or a warehouse.
products:
  - Commerce
release: "264"
---
# Manage Return to Vendor Transfers in Point of Sale

Facilitate the movement of merchandise from a store back to either a vendor or a warehouse.

## Prerequisites

- Modern POS App Build: 5.11.3 and later
- Platform Support: iPhone & iPad
- Offline Support: no

## Configure Return to Vendor Settings in Point of Sale CMS

Set up the store in Point of Sale CMS to handle Return to Vendor (RTV) transfers.

Before ‌using RTV, set up the store in Point of Sale CMS (**Store Management > Stores**). This setup includes specifying the Location Type as either "**Vendor**" or "**Warehouse**". Notably, RTV isn't intended for stores set up as "**Regular**" or "**Outlet types**" and won't ship to these location types.

![The Localtion Type setting in the Edit section of the Stores page in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_store_setup.png)

### Configure Deep Link

In order to access RTV on the app, configure a deep link.

1. Create a layout or use an existing one.
2. Select a cell and select **Deep Link** in the toolbar menu on the right.
3. Go to **Store Associate > Inventory Management**.
4. Select **Vendor Return**.
5. Set and save your changes.![Select a Deep Link for Vendor Return in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_config_deep_links.png)

### Serialized Items Handling

If you have serialized products, it is recommended to turn on the flag "**Enable Serialized Inventory**" for tracking and managing these items. Any action or transaction, including receiving, requires scanning or entering the product's serial number.

1. In CMS, go to **Store Management > Store Settings > OMS**.
2. Expand **Advanced**.
3. Turn on **Enable Serialized Inventory**.
4. Save your changes.

### Configure Email Template for Packing Slips

Configure an email template to print packing slips for RTVs.

1. In CMS, go to **Layouts > Layout Templates > Email & Print Templates**.
2. Select **Add from Template > Return to Vendor Transfer**.
3. Edit the layout to fit your requirements.
4. Publish your changes.![An Email Template for packing slips that you configure in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_packing_slips_email_template.png)

## Accessing Return to Vendor in the POS App

Use the Point of Sale (POS) app to view the Return to Vendor (RTV) options.

On the app, tap the **Vendor Return** deep link you've previously configured in [Configure Deep Link](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise from a store back to either a vendor or a warehouse."). In the example, the deep link was configured as a tile on the Inventory tab.

![The POS app with the Vendor Return tile available on the home screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_deep_link_pos.png)

On the next screen, you'll see a list of transfers. At the bottom of the screen, you'll see a filter and calendar icons. Tap them to filter the list by status or date.

![The Return to Vendor transfers sorted by a range of calendar dates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_tansfer_by_date_pos.png)![Available filters for the Return To Vendor transfers. Closed and Open are selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_closed_open_rtv.png)

### Creating RTV

After tapping **Return to Vendor**, a new screen appears, prompting you to select a vendor for the return. You can search by location, ZIP or Postal code, or store ID. Searching by store ID is for app builds 9.6.1 and later. ![Searching for vendors to whom to return an order in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_search_rts_by_zip.png)

Optionally, you can also add notes regarding the reason for generating the return.

![Adding notes to Return to Vendor trasnfers in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rts_notes.png)

## Initiate Return to Vendor Transfer in the POS App

Start the Return to Vendor (RTV) process by scanning items or entering them manually in the Point of Sale (POS) app.

### Entering Products

To enter products for transfer, you can use an external scanner which auto-populates the quantity on the RTV screen. Alternatively, you can use the device's camera, as noted by the scanner icon at the top right corner. If using the device's camera, tap the back button to return to the RTV screen. ![The Return to Vendor screen in the Store Manager on the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_initiate_transfer.png)

For app builds 9.7.1 or greater, users can add items manually by tapping the search icon at the top right. The product catalog shows up, allowing users to search for items by entering text. Alternatively, using an external scanner populates the search field with the product's barcode value.![The POS app's search function for the product catalog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_initiate_search.png)

After selection, the quantity can be inputted and will be added to the transfer.

After you create an RTV and add items, it'll first decrease the “Return” [inventory](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow you to manage inventory across stores, online, and digital warehouses.") bucket. However, if the return quantity is higher than that, it'll then deduct it from "Available". Inventory is moved out of the store after it's shipped, which is at the time the tracking number is entered.

![Add the quantity of an item to return to the ventor in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_add_quantity.png)

### Serialized Inventory

If[serialized inventory](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_serialized_products.htm&release=264.0.0&type=5 "Point of Sale supports the management of serialized product inventory. In inventory processes such as transfers and receivings, any serialized products must have their serial numbers scanned or manually entered. The following inventory flows support serialized products: Blind Receivings, Store to Store (STS) Transfers, Return to Vendor (RTV), and Advanced Shipping Notice (ASN).") is enabled, scanning a serialized product triggers a prompt to scan its serial number. Serialized products are identified by the '**SerialNumberRequired**' attribute, which can be configured via [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters."). If this attribute is set to **True** and the flag is turned on, the prompt appears. However, if the flag is turned on but the product attribute is set to **False**, no prompt is triggered. If using the device’s camera, this prompt appears at the top of the screen as shown in the screenshot. Scan again to add the product for the transfer. ![The scanner in the POS app and the app is prompting you to scan the barcode for an item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_scanner_searrialized.png)

However, if you're using an external scanner or manually adding a product through the product catalog, a serial number entry window appears instead.![A window in the POS app prompting you to scan the product's serial number to send back to the vendor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_serial_numer_wndow.png)

Entering multiple serial numbers appends them to the list. Each serialized product can be individually removed using the delete option. If all serialized products are deleted, the product itself is removed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note If scanning a barcode with serialized inventory enabled, our system prioritizes checking for serial numbers that match the scanned value. If no corresponding serial numbers are found, it then searches for product IDs.![The serial numbers for an item displayed in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_serial_numbers_match.png)

After the receiving process is complete, details can be exported through [event exports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP).") by mapping the field **RTV\_SerialNumbers**. Serial numbers for each product are listed using a pipe delimiter.

## Complete the Return to Vedor Transfer in the POS App

Close a Return to Vendor transfer, print packing slips, and add tracking numbers.

After scanning all the necessary products into the RTV, you can tap **Close Transfer**. The POS app prompts you to select whether to **Close the Transfer** or **Not Yet**.![The Return to Vendor wndow in the POS all prompting you whter to close the transfer or not.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_close_transfer_or_no.png)

Selecting **Not Yet** returns you to the main RTV screen with your RTV displaying an open status. Transfers with an open status allow the user to go into it to edit or add more products. Transfers with a closed status won't allow the user to edit or add more products. They can only print a packing slip or ship the transfer. ![An open RTV order in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_open_transfer.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Case pack IDs and serialized inventory can't be used together. Their unique serial numbers individually track serialized products, preventing them from being grouped into case packs for collective scanning. Manage each serialized item independently to maintain accurate inventory records.

### Printing Packing Slips and Adding Tracking Numbers

If you select **Close Transfer**, you'll be presented with options to print a packing slip, add a tracking number, or create another transfer.![The Print Packing Slip window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_print_packing_slip.png)

Creating another transfer takes you to a new RTV with the process of selecting a return vendor. If you select to print a packing slip, you'll be prompted to print the packing slip. In the case of adding a tracking number and not printing the packing slip, the app issues a warning: "**Packing Slip was not printed for this transfer. Do you want to continue?**" ![The Add Tracking Number window in the POS that shows a warning about no packing slip being printed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_add_tracking.png)

Selecting **No** returns you to the printing page. Selecting Yes prompts you to enter a tracking number, which is a mandatory field. You can manually type in the tracking number. Alternatively, you can also use the device's camera or an external scanner to scan the number.

After the tracking information is entered, the app brings you to a Successfully Shipped screen with options to:

- **Go to Transfer List** brings you back to the main RTV screen
- **Exit Transfers** brings you back to the Inventory screen
- **Create Another Transfer** allows you to create another transfer

![The Successfully Shipped Window in the POS with three additional options for what to do next.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_successfully_shipped.png)

## Generate Shipping Labels for Return to Vendor Transfers

Create labels in the POS app to use for Return to Vendor (RTV) transfers.

For app builds 9.8.1 or greater, shipment labels can be generated. Refer to [Configuring & Generating Shipment Labels via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing."). ![The Print Packing Slip window in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_packing_slip.png)

## View Known Issues with Return to Vendor Transfers in Point of Sale

Understand known issues with the Return to Vendor (RTV) feature in Point of Sale.

- For app versions less than 9.8.1, while receiving, failure to save your progress can result in the loss of all work, including scanned items, if you tap the merchant logo in the POS app. However, for versions 9.8.1 or greater, users are provided with the option to save before exiting.
- RTVs are structured to correspond to single shipments - one RTV number per shipment. For example, if you're returning three items to the same vendor, they are put in one box, scanned under one RTV number, and sent with one tracking number. However, if these three items are going to different sellers, package them in three boxes. Each box has its own RTV number and tracking number. Our system doesn't support assigning multiple tracking numbers to a single RTV number.
- If a transfer includes a serialized item, users can't select "Receive All" and they individually scan each product in the transfer. Even after scanning the serialized items, the "Receive All" action remains blocked for the remaining items.