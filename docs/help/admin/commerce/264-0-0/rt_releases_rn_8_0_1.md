---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 353a318a2c54cff6ee61d6bbb99916834022413561a9139952baffb260367851
title: Release notes for Modern POS Version 8.0.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_8_0_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_8_0_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3086e9c8a4ed1b0727cf7314972f81e8d97762e58b0763b8a57237eb4e3ed5db
description: Release notes for Modern POS Version 8.0.1, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 8.0.1

Release notes for Modern POS Version 8.0.1, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 8.0.1 r24096. The prior production release is [Release notes for Modern POS Version 7.16.5](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_16_5.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 7.16.5, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Employee Promotions ([Configure Employee Discounts in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_emp_discount_configure.htm&release=264.0.0&type=5 "POS lets employees enter their information to receive purchase discounts. To apply discounts, create a Customer rule that checks for an employee when you create a promotion. You can also configure employee validation using an SPI to validate employee information before applying promotions."))
- HiPay Hosted Page Payment Support (WIP)
- Orders Filter UI Enhancements ([Viewing Order History on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_view_history.htm&release=264.0.0&type=5 "The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow."))
- French Fischttps://support.al Recertification
- Camera permissions for web view to scan
- Endless Aisle order receipt printing
- Receipt Enhancements to customize different receipts ([Receipt Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges."))
- Handling Offline Ghost Tills ([POS Offline Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online."))

## Bug fixes

- Receiving ASN with multiple cartons UI issue
- Inventory adjustments: multiple reason codes for the same product ID
- No Receipt return product popup label update
- Offline Order sync fixed when tax override is done in offline mode.
- Pending payment order screen shows up for orders when pay by link order is done in offline mode.
- Missing scanner icon on cart screen
- Orders with different customer name and different address
- Offline feed timestamps improvements
- Multi language drop down not showing up on thank you screen
- Hide Order Feedback quiz when reprinting of receipt
- Show Error when Adyen pay by link generation fails
- Add payment card on checkout screen failing
- Block adding item to the cart from PLP when tendering has started
- Pickup return product gets selected for return whenever in store product is getting selected.
- Able to void cart when paid partially with cash and try to perform No Sale/Reconcile/Paid In/out/Pickup/close store/safe management
- After deleting of zebra scanner on device manager, unable to do discovery of scanner again
- Zebra scanner connectivity issue after initial discovery
- Mexico Spanish translation fixes
- Restrict applying online tenders when there is intermittent network failure
- Ship to store pickup info error when placing order in guest mode
- Auth status be sent in order submission payload for each tender.

## Open Issues

- Cart - Shipping method gets cleared after deleting pickup item from cart
- Cart - iPhone Cart Summary UI when partial payment is done
- Cart - Not on file product getting added with tax even though tax toggle is disabled
- Cart - Cart cell UI getting cutting off when item level sales attribution is disabled and item level fulfillment is enabled.
- Purchase Order - cell height UI issue cause uneven spacing on the PO History and clone screen
- Quotes - cell height UI issue cause uneven spacing on the Quote screen
- Cart - Order level sales attribution is retained after order placement.
- Offline - Able to place order from multi tender screen in second try when order total exceeds the daily transaction limit
- Inventory Overview - Barcode icon is not showing on UI after initial search
- Cycle Count - Manual cycle count product scan add item to cart when using Zebra scanner
- Device Manger - Red icon on hamburger menu shows up even when all devices are connected
- Cart - Ship to store pickup info shows empty for logged in user
- Cart - Store Address gets cleared when default fulfillment is ship to store after cart is voided and item is added to cart using external scanner.