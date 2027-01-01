---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4273b6b48ee2c3d6e7c9d4b009eb4bf7b6e9456119dfecd37aaef3e141d7728
title: Release notes for Modern POS Version 8.2.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_8_2_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_8_2_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daef418edfa541b9433b8f650e9853b7fe973b06992ed1c8bb1dd4b505e0ac1d
description: Release notes for Modern POS Version 8.2.1, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 8.2.1

Release notes for Modern POS Version 8.2.1, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 8.2.1 r24308. The prior production release is [Release notes for Modern POS Version 8.1.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_8_1_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 8.1.1, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Tap To Pay ([Tap to Pay Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tap_to_pay_overview.htm&release=264.0.0&type=5 "Accept contactless payments directly on an iPhone using the Point of Sale (POS) app."))
- Offline promotion v1.0 GA with BOGO, BXGY ([Create Promotions in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&release=264.0.0&type=5 "Create promotions and automatically validate those promotions in the Point of Sale (POS) app."))
- Multi language support for offline
- Improved handling of Fiserv bluetooth timeout ([Fiserv (Mexico) Payments](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_fiserv_mexico_payments.htm&release=264.0.0&type=5 "Use the Point of Sale (POS) app to make payments with Ingenico Link 2500 terminals over Bluetooth."))
- Zebra bluetooth Scanner Connectivity Enhancements ([Zebra Scanner Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_zebra_scanner_support.htm&release=264.0.0&type=5 "Configure your wired or wireless Zebra scanners in the Point of Sale (POS) to make sure of accurate and efficient barcode scanning."))
- Client Side Validation support for age verification
- Using EPC for Alterations
- Split gift card management deeplink ([Gift Card Support in POS](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_gift_card.htm&release=264.0.0&type=5 "Gift card support in the POS app enables store associates to handle gift card payments, purchases, and returns, streamlining the checkout process. Associates can easily apply gift card tenders, add value to cards, and redeem them for merchandise. With gift card returns, associates can issue refunds to new gift cards, offering customers a convenient option."))
- Order History enhancement ([Viewing Order History on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_view_history.htm&release=264.0.0&type=5 "The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow."))

## Bug Fixes

- Receipt Printers
    - Click on help text info icon on device manager screen causes Crash in Italy region
    - When reset partially applied cash tender or return cash order with printer cover open/No Paper, showing error message but error message is automatically closed
- Scanners
    - Update troubleshooting instructions
    - Ensure scanner is available before initiating connection request
    - Call out scanners not discovered yet with the label **Not Discovered** on DM Screen
    - Both the socket scanners are getting removed from the Device Manager list, when we disconnect both scanner, relaunch and switch connection
- Payment Terminals
    - Elavon payment logs
    - Fiserv MX/Ingenico SDK Update
    - Not able to place the order when switch the payment reader to External and previous transaction was cancelled
    - Fix for Fiserv/Ingenico terminal reboot during the day (at 16:55 PST).
- Tills
    - Able to Reconcile with empty text in customize reason
    - **CREATE TILL** prompt shows immediately after launch even when there is an active till available for the register
    - Till status is showing as **Closed** but still Reconcile button available - Unable to reconcile the particular register till
- Inventory Management
    - ASN Receiving Carton View Showing Incorrect Quantity in Header
    - Hide Search icon when blind receiving transfer is in paused state
- Clienteling
    - Fix in Clienteling screen for truncation of order status label
    - Interstitial not shown after removing user from black book in Clienteling screen
    - While creating Add note in customer view profile, contents are getting pre populated.
- App UI
    - Issue when enable item level delivery dates
    - iPhone issue when click on multi tender tile after applying partial payment or cancel the payment
    - Location access denied prompt is showing twice
    - Notes truncation fix on client profile screen when text is longer
    - Show applied gift card on iPhone cart screen
    - If All peripherals are selected in device manager, still we can see red dot some times
    - In Online mode, save for later option is shown while partial payment is in process
- mPOS register setup with Giftcard as tender only can still pay with card
- When order move from online to offline, still able to add pick up info
- In multi tender, user able to apply the gift card amount more than deposit amount
- When add more than one online product except increase qty in cart page, showing error message on cart page
- When cart is moved from online to offline due to internet failure(intranet present), voiding the cart requires two attempts.
- If resume online cart, the product should get resumed to cart as online product but resumed as instore product.
- App doesn't show **Card is declined** after countdown timer hits 1 sec
- Support for Item level notes, Tax exemption, and credit card authorization details in Receipt layout

## Open Issues

- Offline - Have more than one qualifying or discounted product rule in BOGO or BXGY promotion will not work properly on the cart
- Offline - Able to apply promotion to non merchandise products
- Offline - When applied promotion, difference of $0.01 can be seen on line item price
- Offline - While exchanging the product with applied promotion, tax total and grand total are incorrect
- Offline - In BOGO, when there are multiple set of products eligible for promotion, total discount is incorrect
- Offline - For NOF, cart values are not retaining when we switch from online to offline
- Offline - Error message will be display if logged in offline mode if create till doesn't exist
- Cart - Cart option cell not available on iPhone when cart is empty
- Payments - App triggers the payment on Fiserv terminal sometimes automatically, if item is quickly added to cart and move to cart screen.
- Offline Feeds - App crashes sometimes when download all button is clicked followed by clicking download All button multiple times on download feed screen.
- Cart Screen - App asks for manager approval twice during payment, after cash is applied, and reset tender popup shows up and canceled.
- Receipts - App shows the Employee info label on receipt when there are no details to print.