---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d3335e71b36cf14f3c9c1530d4e5201e19a07644d93544e6f7828033fdb7801
title: Release notes for Modern POS Version 7.16.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_7_16_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_16_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e253408c2f2f78234ff4c3a76a483cb8c821e1dca432aedfafa066121c404bdf
description: Release notes for Modern POS Version 7.16.5, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 7.16.5

Release notes for Modern POS Version 7.16.5, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 7.16.5 r23971. The prior production release is [Release notes for Modern POS Version 7.15.5](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_15_5.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 7.15.5, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Multi-language support
- Offline: Incremental feed load - platform and app ([Product Delta Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_product_delta.htm&release=264.0.0&type=5 "The POS delta feed lets you update product information, such as price and inventory, and add new products. This incremental product feed minimizes bandwidth use and lets you provide frequent updates to the POS app offline product feed. Now you can keep your product information current without importing a full product feed each time. Improve efficiency with faster, targeted updates."))
- Offline: Support tax override ([POS App Taxes Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_tax_configure.htm&release=264.0.0&type=5 "Store managers can show and override taxes as needed, ensuring compliance with recent tax changes and special promotions. Customers can efficiently manage tax rates and exemptions with manager approval for overrides, and customize tax visibility and breakdowns in the Retail Cloud POS app."))
- Cancel order ([Editing Orders on POS App)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_edit.htm&release=264.0.0&type=5 "With the POS app, you can change an order after it's placed but before it's fulfilled. Update quantities, remove items, or apply discounts to meet your customers' changing needs. Quickly adapt to requests and ensure order accuracy, leading to increased customer satisfaction and efficient service.")
- Display order notes on paper receipts ([Order Notes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_notes.htm&release=264.0.0&type=5 "The POS app allows associates to add notes to orders and to items in an order. Store associates have the ability to add notes during checkout, in the order details screen, and to a suspended cart. Notes are also visible when creating a quote."))
- Offline hardening tied to connection to the hardware peripherals and network calls
- Configurable logging with the POS app
- Stability by removing swift explicit unwrapping
- Spanish/Mexico localization updates
- Display and allow edit of preferred language from the clienteling profile screen
- Auto-apply deposit amount from the multi-tender screen ([Supporting Layaways & Deposits on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_laway_deposit.htm&release=264.0.0&type=5 "POS app supports partial payments/deposits while creating an order. An order is eligible for partial payments if it has online items. Partial payments can be done in two ways in the POS app: creating a layaway order and adding a deposit amount to an order. Only online orders define Layaway orders, while deposits can be a mix of in-store and online orders. The deposit must be more than the total of items in-store. If the deposit is less than 25% of the total for online purchases, a warning is shown.")

## Bug fixes

- UI issue of the cart screen on iPod devices
- Special instruction pop-up fix
- Order history showing different store associate IDs on iPod and iPad devices
- UI issue of the app permission page on iPod devices
- No sales rep selected during multi-tender sales
- Hardware-related bug fixes
- Fix for manual price override on paper receipts
- Offline tax calculation to support tax class of ANY
- InStore and remote pay-by-link internet failure handling
- SKU-level gift receipt fix
- Deposit fee amount fix on paper receipts during return
- Barcode scanning fix for store-to-store transfer flow
- Second payment for layaway/deposit order during edit flow
- Elavon 24 hr Date format change to address intermittent reboot issues

## Open Issues

- BOPIS/BOFIS - Unable to pack orders with products that have a serial number.
- Cart - Products with serial number issues from PDP.
- Cart - Wrong address can't be updated for Ship to Home option after switch to Ship to store and Ship to Home again
- Cart - Unable to add payment card on checkout screen
- Cart - Not able to complete the payment using paypal device.
- Suspend/Resume Cart - Cart with no address is saved and resumed shows Ship to Home when default fulfillment type is Ship to Store.
- Device manager - Unable to connect to a Zebra device after deleting it in the device manager.
- Offline - Able to initiate credit card payment when the order total exceeds the **Daily Transactions Amount** limit because of a rounding error.
- Offline Feed - If product delta feed fails to update, app will indicate download is still in progress.
- Returns - BORIS order id scan show product lookup option
- Tenders - Able to add items to the cart from PLP when tendering has started.