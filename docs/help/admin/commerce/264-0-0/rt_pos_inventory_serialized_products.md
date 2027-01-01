---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb611049b1c074f4e3783149ee4b7ef95fcfff79885ebeb4583cbe225e4df8a2
title: Inventory Management of Serialized Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_serialized_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_serialized_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41b8c4386705fe0f0d2ccee74101424a4d453d312f390384a2a0a866cc6227e9
description: "Point of Sale supports the management of serialized product inventory. In inventory processes such as transfers and receivings, any serialized products must have their serial numbers scanned or manually entered. The following inventory flows support serialized products: Blind Receivings, Store to Store (STS) Transfers, Return to Vendor (RTV), and Advanced Shipping Notice (ASN)."
products:
  - Commerce
release: "264"
---
# Inventory Management of Serialized Products

Point of Sale supports the management of serialized product inventory. In inventory processes such as transfers and receivings, any serialized products must have their serial numbers scanned or manually entered. The following inventory flows support serialized products: Blind Receivings, Store to Store (STS) Transfers, Return to Vendor (RTV), and Advanced Shipping Notice (ASN).

## Set Up Serialized Inventory

Set up serialized inventory to manage serialized products effectively. Configure the Product Feed and enable serialized scanning in Store Settings to ensure accurate tracking and management of serialized items.

Prerequisites

- Modern POS App Build: 9.10.1 or above
- Platform Support: iPhone & iPad
- Offline Support: Yes

Serialized products are identified by the SerialNumberRequired attribute, which is configured via the [Product Feed](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product.htm&release=264.0.0&type=5 "Create a robust user experience in the POS app by viewing product details such as search results and filters."). This attribute is a boolean: setting it to True indicates that the product is serialized, prompting users to scan its serial number in the POS app. If set to False, users will not receive a prompt to scan.

Enable serialized scanning or manual entry on the POS app.

1. Go to **Store Management** | **Store Settings** | **OMS**.
2. Expand **Advanced**.
3. Toggle on the flag, Enable Serialized Inventory.

## POS App Flows and Serialized Inventory

Manage serialized inventory effectively in the POS App by following specific flows for ASN receiving, blind receiving, RTV, STS transfers, and cycle counts. Ensure accurate tracking and error handling to maintain reliable inventory records.

### ASN Receiving

When processing an ASN receipt for serialized products, each item must be scanned to capture its serial number, which is listed below the product description.

![ASN receiving screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_serialized_pos1.png)

If using the device’s camera, the prompt to scan the product's serial number will appear at the top of the screen as shown in the below screenshot. Scan again to add the product for the transfer.

![ASN receiving prompt screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_serialized_pos2.png)

However, if you are using an external scanner, a serial number entry modal will appear, allowing you to scan or manually enter the serial number. The POS app will display an error message if an incorrect serial number is entered or scanned. It will also alert you if a serial number is scanned twice.

![ASn receiving screen error](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_serialized_pos3.png)

Important: Case pack IDs and serialized inventory cannot be used together. Serialized products are individually tracked by their unique serial numbers, preventing them from being grouped into case packs for collective scanning. Each serialized item must be managed independently to maintain accurate inventory records.

_The error displayed below occurs when you attempt to receive all items in a shipment without individually scanning each item._

![ASN receiving screen individual products error](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_serialized_pos4.png)

When a serialized product is successfully scanned, a checkmark will appear to the left of it. If there are discrepancies due to overscanning or underscanning, tap **Rescan** to restart the scanning process for the product. When the receiving process is complete, the details will be recorded in an event file. Serial numbers for each product will be listed using a pipe delimiter.

![ASN receiving checkmark and rescan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_serialized_pos5.png)

For an overview of ASN Receiving, please refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_asn_receiving.htm&release=264.0.0&type=5 "Set up accurate inventory receiving, check merchandise against prearrival notifications, and set reason codes for inventory mismatches in Point of Sale.").

### Blind Receiving

For an overview of Blind Receiving and to understand how serialized inventory is managed during the process, please refer to the following [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_blind_receiving.htm&release=264.0.0&type=5 "Allow stores to receive products without requiring an Advance Shipping Notice (ASN) in Point of Sale.").

### Return to Vendor (RTV)

For an overview of RTV and to understand how serialized inventory is managed during the process, please refer to the following [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise from a store back to either a vendor or a warehouse.").

### Store to Store Transfer (STS)

For an overview of STS Transfers and to understand how serialized inventory is managed during the process, please refer to the following [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.").

### Cycle Counts

For an overview of Cycle Counts and to understand how serialized inventory is managed during the process, please refer to the following [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_configure_cycle_count_options.htm&release=264.0.0&type=5 "Improve cycle counts using serialized inventory and bulk entry to identify and track individual items uniquely in Point of Sale CMS.").

### Adjustments

For an overview of STS Transfers and to understand how serialized inventory is managed during the process, please refer to the following [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_managing_inventory_adjustment_batch.htm&release=264.0.0&type=5 "Adjust inventory counts for your store items in Point of Sale CMS and gain better insights into the adjustments via reports.").

## Serialized Inventory Known Issues and Restrictions

When using Case Pack Receivings, case pack IDs and serialized inventory are incompatible. When conducting cycle counts, scanning the same serial number in multiple batches can result in the same serialized item being recorded multiple times.

### Case Pack Receivings

Case pack IDs and serialized inventory cannot be used together. Serialized products are individually tracked by their unique serial numbers, preventing them from being grouped into case packs for collective scanning. Each serialized item must be managed independently to maintain accurate inventory records.

### Cycle Counts: Handling Duplicate Serial Numbers

If you scan the same serial number in multiple batches, it will record multiple quantities for the same serialized item.