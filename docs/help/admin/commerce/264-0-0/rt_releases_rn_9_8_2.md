---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48b12e95e7905ed1cd90b0fdbcb71106ad0192449588f2958b52ee4607fb4c39
title: Release Notes for Modern POS Version 9.8.2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_8_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_8_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78a4f72e658898deab5e5f1c79faf9103da9e207eed8fef6e67648accc198079
description: Release notes for Modern POS Version 9.8.2, including features, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 9.8.2

Release notes for Modern POS Version 9.8.2, including features, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is **9.8.2 r25935**. The prior production release is [Release Notes for Modern POS Version 9.8.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_8_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 9.8.1, including features, bug fixes, and open issues.").

## Known Issues

- Bug fixes and enhancements included in this build are only targeted for [Omnichannel (v2) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel."). Omni V1 was not tested for this build and is not considered supported on this and future versions of the POS app.
- **Note:** For app versions 9.6.1 and above, if a product with a bottle deposit value of 0 is added to the cart, the bottle deposit field will be hidden in offline mode. In online mode, the field will remain visible but display a value of 0.

## Features

- Customer Loyalty Program Enhancement ([POS Loyalty Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_clienteling_loyalty_overview.htm&release=264.0.0&type=5 "Point of Sale supports loyalty integration. This integration facilitates the search for loyalty customers within the app, and shows and applies available rewards to the cart.") )
- Custom Words for Voice Commands
- SPI Extensibility for Shipping Aggregators - Store to Store (STS), Return to Vendor (RTV), and deep link ([Printing Shipping Labels SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_shipping_labels_spixml.htm&release=264.0.0&type=5 "Select and integrate various shipping services, configure prepopulated item weights and box dimensions, and create multiple boxes during packing."))
- NetSuite Order Search Improvements and Pagination ([Updated Settings](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite.htm&release=264.0.0&type=5 "Enable order management by integrating your NetSuite ERP with Point of Sale CMS. Begin with an initial configuration on your NetSuite account. Then, complete the setup in the CMS."))
- Warn Store Associates of Unsaved Data in Inventory Management Screens ([Advanced Shipping Notice (ASN)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_asn.htm&release=264.0.0&type=5 "The Advanced Shipping Notice (ASN) feed provides specifications for inbound shipping notices in Point of Sale. Warehouse shipping information is sent to receiving clerks before merchandise arrives at the store. Receiving clerks use ASN to verify delivered merchandise by scanning barcodes, labels, pallets, cartons, or UPC tags. Once received, the merchandise is added to the on-hand item list."), [Blind Receivings (BR)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_blind_receiving.htm&release=264.0.0&type=5 "Allow stores to receive products without requiring an Advance Shipping Notice (ASN) in Point of Sale."), [RTV](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_rtv_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise from a store back to either a vendor or a warehouse."),[Inventory Adjustment Known Issues and Restrictions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_known_batch_issues.htm&release=264.0.0&type=5 "Stay informed about common issues and restrictions to optimize your Point of Sale (POS) app experience."))
- Email and Print Receipt Tags for Attributed Associate (Line and Order) ([Comprehensive Print Tags List](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag."), [Email](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_tags_list.htm&release=264.0.0&type=5 "Show dynamic data in your layouts by using Point of Sale print tags as placeholders. Each tag includes its description, location, receipt components, group list, and data mapping. Grouped lists output multiple data points for each tag."))
- Display Cash and Carry Total During Bank deposit ([Supporting Layaways & Deposits on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_laway_deposit.htm&release=264.0.0&type=5 "POS app supports partial payments/deposits while creating an order. An order is eligible for partial payments if it has online items. Partial payments can be done in two ways in the POS app: creating a layaway order and adding a deposit amount to an order. Only online orders define Layaway orders, while deposits can be a mix of in-store and online orders. The deposit must be more than the total of items in-store. If the deposit is less than 25% of the total for online purchases, a warning is shown."))
- Show details for Completed Blind Receipt Orders ([Creating New Blind Receiving](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_blind_receiving.htm&release=264.0.0&type=5 "Allow stores to receive products without requiring an Advance Shipping Notice (ASN) in Point of Sale."))
- Bulk Scanning Support for Store to Store Transfers ([Managing Inventory: Store to Store (STS) Transfers](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_types_of_inventory_events.htm&release=264.0.0&type=5 "View the different export event types in Point of Sale CMS."))
- Serialized Inventory Management Enhancement ([Supporting Serialized Products for Sales & Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_serialized_products.htm&release=264.0.0&type=5 "Point of Sale supports the management of serialized product inventory. In inventory processes such as transfers and receivings, any serialized products must have their serial numbers scanned or manually entered. The following inventory flows support serialized products: Blind Receivings, Store to Store (STS) Transfers, Return to Vendor (RTV), and Advanced Shipping Notice (ASN)."))
- Ability to Place Order From Multi-Tender Flow When Deposit Amount Is $0 For Online Items in Cart

## Bug Fixes

**Order Management**

- **\[9.8.2\]** External orders were not displaying on the returns flow.
- Added support for external scanners in Buy Online, Fulfill In-Store (BOFIS) shipping tracking number field.
- Fixed issue where the "Applying" spinner displayed for an extended period when PO history filters were used without a date.
- Fixed issue where attempting to search for an order by product ID during the Returns & Exchanges process incorrectly triggered a "Sorry! We cannot refund this order!" error message.

**Payments**

- Updated handling of repeated cashout failures for gift cards via Adyen terminals.
- Updated processing for failed refunds involving gift card cashouts for Verifone terminals.
- Resolved issue where the app became unresponsive when closing the credit card search prompt on Verifone terminals.
- Addressed connection failures during order credit card (CC) searches in 1:N terminal topology configurations.
- Corrected terminal input field layout issues when "Cancel" is selected on Verifone terminals.

**Crashes**

- Fixed crashes related with disconnection of Socket scanners from the register.
- Addressed intermittent crashes related to Zebra scanners.
- Resolved app crashes under poor network conditions.
- Fixed crashes occurring during document printing via AirPrint on iOS 16 registers.
- Corrected crashes linked to connecting/disconnecting an Epson printer.

**UI/UX**

- Fixed toggle selection UI to display the correct omni fulfillment type upon change.
- Resolved issue where cart options deep link did not close the interstitial popup.
- Made customer search results scrollable.
- Ensured the screen auto-scrolls to display the notes textfield during Buy Online, Pickup In-Store (BOPIS) / Reserve Online, Pickup In-Store (ROPIS) entry.
- Fixed issue where tapping multiple times on Customer Lookup displayed multiple customer search pages.
- Updated the product exchange process to reflect changes in return item quantity on the line item UI.
- Adjusted padding in the return selected page and for the fulfillment grouping label on iPhone.
- Fixed display of partial shipping method IDs in order details page on iPhone.

**Offline**

- Corrected functionality of the reset Zebra deep link (Hamburger Menu) in offline mode.
- Fixed "Last downloaded at:" timestamp in Offline Logs screen to correctly update for product deltas.

**Miscellaneous**

- Fixed the Forgot Password Layout to not retain the last user's details.
- Addressed issue where Search Product interstitial loaded with a different variant of the searched product.
- Resolved issues where scanning an order ID or product before associate login displayed incorrect prompts without register information.
- In Safe Management, corrected app behavior to prevent changing the reason while confirming adjustment amounts.
- Fixed issue where entering more than 512 characters displayed an "Updating" spinner in safe management.

## Open Issues

**Cart**

- Shipping address remains visible in the cart even after the customer logs out (#48266)
- Prefilled shipping address is not cleared when the user closes the 'Enter Shipping Address' popup (#46971)

**Crashes**

- Intermittent crashes occur while rendering the signup interstitial (#48239)
- App crashes due to out of memory errors; enhancements needed to handle low memory warnings (#48293, #48327, #46193)

**Inventory**

- When creating a cycle count on the app, the "Date" field header is labeled as "Description" (#48557)

**Order Management**

- No error message displayed when phase one of the multi-tender flow fails (#48284)
- Entering orders in lowercase caused issues when searching the Electronic Journal for exchange or return transactions (#48841).

**UI/UX**

- Similar to Order Management issue #48284, indicating a systemic problem (#48272)
- After changing the country, despite auto-login succeeding, a login prompt appears (#48269)
- Quantity count in the STS header does not update immediately after entry (#48316)
- Scroll position is not retained in the customer profile screen when navigating forward and back (#48210)
- More Options popup does not dismiss when opting to print a Quote (#48155)
- 'Apply Tender' button responds to multiple taps, potentially leading to errors. (#47122)

**Miscellaneous**

- For the 'Hamburger Quiz', answers to mandatory 'Multi choice, multi select' questions are not saved (#48301)