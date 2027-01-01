---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93229f7de4a7fd5421507c3379b2431c7a25f3e979268adfa6989f98b5f5ef2c
title: Offline Returns POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_offline_pos_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_offline_pos_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13bc33c95d858d96d71ca8edbe66a7e828648f5036e7d2b5e6341d842d8ec891
description: This feature is used by a store associate when a customer wants to return products. The associate launches the Return deeplink and initiates a return by scanning the barcode on the receipt provided by the customer or scanning the item directly if no receipt is provided.
products:
  - Commerce
release: "264"
---
# Offline Returns POS App Flow

This feature is used by a store associate when a customer wants to return products. The associate launches the Return deeplink and initiates a return by scanning the barcode on the receipt provided by the customer or scanning the item directly if no receipt is provided.

## Receipt Return

The associate scans the barcode on the receipt and the app navigates to the return screen.

The associate can click on the scan icon on the top right to scan the item(s) that needs to be returned for the order.

They have the option to correct the price with a reason code.

## No Receipt Return

A customer can still process a return without their original receipt. For app builds less than 9.0.1, a customer can initiate a return by scanning an item. For app builds 9.0.1 and above, you can now scan, manually enter, and search catalogs as well.

## Scanning / Manual Entry

After tapping **Add Product**, you’re given three options to search for a product. For looking up a product by scanning its barcode, click on the barcode icon. In case the barcode can't be scanned for whatever reason, you can also manually enter the product ID to the left of the barcode icon.

## Catalog Search

If scanning or manual entry isn't an option, you can look up a product by searching for it in the catalog. Tap **Search Products**.

After an item is selected, you'll need to select a reason for the return. The app then navigates to the return screen. Items can always be added at any time by returning to the initial screen.