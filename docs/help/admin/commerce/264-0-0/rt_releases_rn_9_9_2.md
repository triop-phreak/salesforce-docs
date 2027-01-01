---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2375c6c7d0a688e4cd0dd1144166d38c1e7de48105a167bfcb3943a46967a50d
title: Release Notes for Modern POS Version 9.9.2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_9_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_9_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0949705aff89a4aad08758c20ca274a9244ce2b8c8be5c60cb1c508a89c790a
description: Release notes for Point of Sale Modern POS Version 9.9.2, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 9.9.2

Release notes for Point of Sale Modern POS Version 9.9.2, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is **9.9.2 r26008**. The prior production release is [Release Notes for Modern POS Version 9.9.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_9_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.9.1, including features, bug fixes, and open issues.").

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- **Note:** In the case where the bottle deposit value for a product is 0 and the product is added to the cart, the bottle deposit field will be hidden in offline mode. This change will take effect in app versions 9.6.1 or greater. However, in online mode, the bottle deposit will still be displayed as 0.

## Features

- Multiple Shipping Addresses Per Order ([Omnichannel: Delivery and Pickup Date Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_delivery_and_pickup_date_overview.htm&release=264.0.0&type=5 "Configure Delivery and Pickup Dates for Omnichannel in Point of Sale."))
- Item Attributes in Cart During Edit Order ([Configuring Product Display Labels](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_product_display_labels.htm&release=264.0.0&type=5 "Select which product identifiers can be shown throughout the Point of Sale (POS) app to help confirm the items in an order for a faster and more efficient checkout process."))
- Shipping Aggregator SPI - STS/RTV Update Tracking Number ([Configuring & Printing Shipping Labels via SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing."))
- GiftCard (CheckBalance, Activate, Load, Cash out) Outside of Cart Options ([Comprehensive List of Deep Links](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_list.htm&release=264.0.0&type=5 "Explore a detailed list of Point of Sale account deep links, each with a clear description and supported context. Use these links to help users quickly navigate to specific features and functionality, enhancing their experience and streamlining retail operations."))
- Cycle Count Creation - Remove Error Message on Creating a Cycle Count on App ([Creating or Starting Cycle Counts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_creating_or_starting_cycle_counts.htm&release=264.0.0&type=5 "Create cycle counts to accurately manage inventory records. You can create them in the Point of Sale (POS) CMS, the POS app, or with an API."))
- Corporate Transfer - When Scanning with a Device Camera, Create CTA on Scanning Screen to return to Transfer ([Managing Inventory: Corporate Transfers (CTS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_corporate_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences."))
- Top Navigation Bar Enhancements for iPhone, Tab Icons ([Customizing Navigation Bars on Your POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_customize_nav_bars_pos_app.htm&release=264.0.0&type=5 "Set up the navigation bar, hamburger menu, and tabs within the Point of Sale Point of Sale (POS) app. Control the tab display by selecting visibility options, such as always visible or visible to signed-in users only. Configure app settings like tab color, text color, and icon visibility to create a streamlined user experience."))

## Bug Fixes

**Order Management**

- Prepopulated shipping address is not saved on the cart screen when the billing address is entered first.
- Shipping address is not retained after customer logout.
- Tender type dropdown value resets once the filter is saved in the order search flow.
- Manual receipt Id order search is not working for portgual region.

**Payments**

- Error message is not displayed when phase one fails in the multi-tender flow.

**UI/UX**

- Fixed UI issue on the order details page after adding product-level notes.
- "Ship To Home Current Store" omni-type items are now correctly shown under the "Ship to Home" section on receipts.
- Fixed UI issue in the client profile screen where the scroll position reset upon navigating back.
- Calendar filter now displays the current year date if the selected month or quarter is from last year.
- The "More Options" popup quote is now retained in the print receipt preview screen.
- Fixed padding issue in the Order History screen.

**Offline**

- Unable to scan the second item or order ID after resetting the Zebra scanner in offline mode.

**Miscellaneous**

- Ship To Home Customer Service (CS) line item is listed under the Ship to Home label in the receipt.
- The STS (Ship to Store) header quantity count does not increase immediately after adding a count in the "Input the Quantity" field.
- In the customer login process, users are unable to change customers after attempting an invalid customer search in the order history search filter.
- Fixed the issue of saved carts inline deeplink not being rendered on Clienteling Layout

**Scanner**

- Intermittent issue where Zebra scanners, when connected via Epson printers, fail to reconnect seamlessly.

## Open Issues

**Cart**

- Cart omni fulfillment type is not reset to default after the suspend cart action (#48527).
- While exchanging In Store and Ship to Home products, the In Store return line item is removed from the cart (#48643).
- App allows to place an order after customer session timeout (#48829)

**Inventory Management**

- UPC Not Found interstitial is displayed when an item is scanned for full cycle count for the first time (#48763).

**Order Management**

- Incorrect return quantity is shown on the order details screen when the same item is returned in multiple transactions (#48647).

**Offline**

- Default associate ID does not show when saving the associate interstitial without selecting an associate (#48659).

**UI/UX**

- Incorrect return order amount displays on the Thank You screen after updating item-level notes in the order details page (#48766).
- Selected year on the calendar filter is not retained in some scenarios (#48712).
- The week filter on the reports screen sometimes shows previously selected dates (#48711).
- In the Associate Login Report, applying the March month filter displays February month details (#48709).
- Shipping address is not displayed on the order details screen when multiple shipping flags are enabled (#48692).
- Customer search interstitial moves up while entering customer details on the cart page (#48662).
- Returned product details are partially hidden when the item description is two lines (#48645).
- Quantity dropdown arrow on the return screen is partially hidden when the selected quantity is 100 or more (#48642).
- The "Add customer information" section overlaps with the fulfillment label (#48641).

**Miscellaneous**

- When the till is configured as None, the till ID still shows under the cart summary section in some cases (#48731).
- Scanned invalid order ID using the internal scanner is not populated properly in the "Select By Receipt" lookup option in Order History (#48708).