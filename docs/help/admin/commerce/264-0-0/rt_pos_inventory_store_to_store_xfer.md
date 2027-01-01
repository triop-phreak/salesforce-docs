---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f9ec55483a5ac20295c89a36f56f33ba81142d0eed27025bb297f7855d8a838
title: Manage Store to Store Inventory Transfers in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_store_to_store_xfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62d3e4f34c0f89cca5d0892a3e6cd614e494d528f8a838715cdce4e125b77678
description: Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.
products:
  - Commerce
release: "264"
---
# Manage Store to Store Inventory Transfers in Point of Sale

Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.

Point of Sale's Store-to-Store (STS) Transfer feature is part of [Inventory Management](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow you to manage inventory across stores, online, and digital warehouses.") within the Point of Sale (POS) app. They are initiated in the POS app, which is in contrast to [Corporate Transfers (CTS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_corporate_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences.") that are initiated in CMS.

## Prerequisites

- Modern POS App Build: 5.8.2 or later
- [Supported POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.")
- Offline Support: no

## Configure Point of Sale CMS for Store-to-Store Transfers

Set up the store in Point of Sale CMS to handle Store-to-Store (STS) transfers.

### Configuring Deep Link

To get started, configure a deep link that you can use in the Point of Sale (POS) app to access STS transfers.

1. Create a layout or use an existing one.
2. Select a cell and select **Deep Link** in the toolbar menu on the right.
3. Go to **Store Associate > Inventory Management**.
4. Select **Store-to-Store Inventory Transfers**.
5. Set and save your changes.

### Serialized Items Handling

If you have serialized products, it is recommended to turn on "**Enable Serialized Inventory**" for tracking and managing these items. Any action or transaction, including receiving, requires scanning or entering the product's serial number.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Case pack IDs and serialized inventory can't be used together. Their unique serial numbers individually track serialized products, preventing them from being grouped into case packs for collective scanning. Manage each serialized item independently to maintain accurate inventory records.

1. Go to **Store Management > Store Settings > OMS**.
2. Expand **Advanced**.
3. Turn on **Enable Serialized Inventory**.
4. Save your changes.

### Configuring Bulk Scanning

This step is optional, but configure it to permit bulk scanning during transfers. After a product or case pack is scanned, you'll have the option to enter its quantity rather than scanning it individually.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

This feature is only available for app builds 9.8.1 and later.

1. Go to **Store Management > Store Settings > OMS**.
2. Expand **Advanced**.
3. Turn on **Enable Bulk Receiving of Items**.
4. Save your changes.

## Initiate Transfers in the POS App

Tap the Store-to-Store Inventory Transfers link to see a list of transfers that are open, have been sent, or have been canceled.

You can sort this list by date or status.

### Statuses and Events

View the available statuses & associated [Export Event](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP).") in the table.

  
| Description | Status | Export Event |
| --- | --- | --- |
| Items are scanned, and the transfer is complete but not yet shipped | Closed | N/A |
| Items that are yet to be scanned or haven't been completely scanned | Open | STS\_TRANSFER\_STARTED\_EVENT |
| Items are scanned, the transfer is complete, and it's been shipped | Shipped | STS\_TRANSFER\_SHIPPED\_EVENT |
| Items were received at the destination store | Received | STS\_TRANSFER\_COMPLETED\_EVENT |
| Transfer has been canceled | Canceled | STS\_TRANSFER\_CANCELLED\_EVENT |

![A list of open STS transfers in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_initiate_sts_xfer.png)

Create a transfer by tapping **Create Store Transfer** at the bottom of the screen. Configure the **Destination Store** (the store that'll receive the items). You can search for a store by location, ZIP/Postal code, or store ID. Searching by store ID is only available for app builds 9.6.1 and later.

![The Destination Store screen in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_initiate_sts_create_new.png)

Optionally, add a description of the transfer under **Notes**.

![Adding STS transfer notes on the Destination Store screen of the STS section in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_initate_sts_xfer_notes.png)

## Add and Pack Items To Transfer in the POS App

View Store to Store (STS) transfer details, add items to the transfer, and pack the items in boxes using the Point of Sale (POS) app workflows.

To start the transfer process, scan items using an external scanner or the device's camera by tapping the scan icon at the top right.

![The Scan icon at the top right of the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_add_pack_scan_icon.png)

For app builds 9.7.1 and later, users can add items manually by tapping the search icon at the top right. The product catalog shows up, allowing users to search for items by entering text. Alternatively, using an external scanner populates the search field with the product's barcode value.

![A window showing an item to add to the STS transfer in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_sts_add_manually.png)

After selection, the quantity can be inputted and added to the transfer. This window appears irrespective of whether [bulk receiving functionality](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.") is turned on or turned off.

![A window in the POS app that prompts you to confirm the quantity of an item to add to the STS transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_add_quantity_xfer.png)

As you add items, the expected workflow involves packing one box at a time. Because only one tracking number is assigned for all the boxes created, note that you only create transfers if initiating a new shipment of orders, not for each box created.

### Serialized Inventory

If[serialized inventory](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.") is enabled, scanning a serialized product triggers a prompt to scan its serial number. Serialized products are identified by the '**SerialNumberRequired**' attribute, which can be configured via [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds.htm&release=264.0.0&type=5 "Point of Sale data feeds streamline data integration, ensuring your retail operations run on accurate and up-to-date information. Configuring data feeds involves managing feeds and setting field mappings, so you can customize the flow of information. Refer to the feed file specifications to ensure data integrity and compatibility with the Point of Sale platform. By configuring data feeds properly, you gain better visibility into your retail business and optimize decision-making."). If this attribute is set to **True** and the flag is enabled, the prompt appears. However, if the flag is turned on, but the product attribute is set to [False](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds.htm&release=264.0.0&type=5 "Point of Sale data feeds streamline data integration, ensuring your retail operations run on accurate and up-to-date information. Configuring data feeds involves managing feeds and setting field mappings, so you can customize the flow of information. Refer to the feed file specifications to ensure data integrity and compatibility with the Point of Sale platform. By configuring data feeds properly, you gain better visibility into your retail business and optimize decision-making."), no prompt is triggered. If using the device’s camera, this prompt appears at the top of the screen as shown in the screenshot. Scan again to add the product for the transfer.

![The device's scanner prompting you to scan the item to add to the STS transfer in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_rtv_scanner_searrialized.png)

However, if you're using an external scanner or manually adding a product through the product catalog, a serial number entry window appears instead.

![A window in the POS app prompting you to scan an item's serial number or enter the serial number manually in the textbox provided.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_sts_xfer_add_serial_number.png)

Entering multiple serial numbers appends them to the list. Each serialized product can be individually removed using the delete option. If all serialized products are deleted, the product itself is also removed.

After the receiving process is complete, details can be exported through[Export Event](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP).") by mapping the field **STS\_SerialNumbers**. Serial numbers for each product are listed using a pipe delimiter.

![THe STS transfer screen in the POS app with the serial numbers for the items showsn.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_sts_xfer_map_serial_number.png)

### Bulk Scanning

If[bulk scanning](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.") is enabled, scanning a product or case pack triggers a window to show. This allows you to enter the quantity before adding it to the transfer. If turned off, each scan increments the quantity by one. The window won't show if [serialized inventory](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.") is enabled.

![A window in the POS app that prompts you to confirm the quantity of an item to add to the STS transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_add_quantity_xfer.png)

## Finalizing Store-to-Store Transfers in the POS App

Complete preparations for the Store to Store (STS) transfer. Finish packing items and generate packing slips and tracking numbers.

After scanning all the items, tap **Close Transfer** to complete the process. As items are packed, the Allocated [inventory bucket](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_mgmt.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow customers to manage inventory across stores, online, and digital warehouses.") increases, and the Available inventory bucket decreases automatically.

![The number of products of a certai type in an order showing in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_sts_close_xfer_inventory_bucket.png)

A confirmation prompt appears. If **Not Yet** is tapped, you'll return to the original STS screen. All scanned products are saved and the transfer status remains "**Open**". To close it, go to the details of the open transfer and tap **Close Transfer**.

![The Close Transfer window showing in the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_sts_close_xfer.png)

After you've closed the transfer, you can print the packing slip, add a tracking number, or create another transfer. After the tracking number is updated, the transfer status updates to "**Shipped**". Transfers can't be canceled after they've been shipped.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important

Using the transfer ID as the tracking number results in an error message being displayed.

![The Print Packing Slip window showing in the POS app, prompting you to print a packing slip, add a tracking number, or create another transfer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_sts_xfer_printPacking.png)

After items are shipped, the Allocated inventory bucket decreases, and the In-Transit inventory bucket increases automatically.

### Configuring and Printing Shipping Labels

For app builds 9.8.1 and later, you can generate shipping labels. Refer to [Configuring & Printing Shipping Labels via Point of Sale SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing.").

## View Known Issues with Store-to-Store Transfers in Point of Sale

Understand restrictions that exist with Store to Store (STS) transfers in Retail Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

- Case pack receiving is not supported at this time.
- If a transfer includes a serialized item, users can't select "Receive All" and can individually scan each product in the transfer. Even after scanning the serialized items, the "Receive All" action remains blocked for the remaining items.