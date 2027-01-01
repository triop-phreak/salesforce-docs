---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab2c171c0aeab5d273547375ae9805dcb31be66a2c95164195d1fb8967dba29e
title: Release notes for Modern POS Version 9.0.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_9_0_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_9_0_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f091816d22844b155df33809eb7ffc5b1a91cd7cf6ea5d3a01711be945a374a2
description: Release notes for Modern POS Version 9.0.1, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 9.0.1

Release notes for Modern POS Version 9.0.1, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 9.0.1 r25027. The prior production release is [Release notes for Modern POS Version 8.10.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_8_10_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 8.10.1, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Best Price Promo Enhancement - Offline ([Create Promotions in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_promotions.htm&release=264.0.0&type=5 "Create promotions and automatically validate those promotions in the Point of Sale (POS) app."))
- Multiple Shipping Methods in POS Checkout ([Omnichannel: Configuring Shipping Methods on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_configuring_shipping_methods_on_pos_app.htm&release=264.0.0&type=5 "Configure shipping methods in Point of Sale CMS’s Point of Sale (POS) app to host and select how to ship goods without external calls."))
- Large Cycle count ([Creating or Starting Cycle Counts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_creating_or_starting_cycle_counts.htm&release=264.0.0&type=5 "Create cycle counts to accurately manage inventory records. You can create them in the Point of Sale (POS) CMS, the POS app, or with an API."))
- Lowest Price in x Days in Offline ([NRR Lowest Price Calculation](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_calculation.htm&release=264.0.0&type=5 "Point of Sale calculates the lowest price based on these criteria: Store Historical Prices, Product Multi-Region Historical Prices, and Product Historical Prices. When the lowest price is found for a given number of days, that price is returned as the NRR lowest price."))
- ASN Receiving - Pause and Resume Functionality ([Advanced Shipping Notice (ASN)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_specs_asn.htm&release=264.0.0&type=5 "The Advanced Shipping Notice (ASN) feed provides specifications for inbound shipping notices in Point of Sale. Warehouse shipping information is sent to receiving clerks before merchandise arrives at the store. Receiving clerks use ASN to verify delivered merchandise by scanning barcodes, labels, pallets, cartons, or UPC tags. Once received, the merchandise is added to the on-hand item list."))
- Create Quote from Cart ([Create a Deep Link for Quotes From Cart](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "You can create quotes from a suspended cart. Alternatively, you can create quotes directly from the cart by configuring a deep link. After a quote is created, it logs a quote created event in the Electronic Journal."))
- Offline - Search for Products for Returns ([Offline Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_offline_returns.htm&release=264.0.0&type=5 "The POS app allows orders to be returned in offline mode. An order can be returned by scanning the order receipt or if the user doesn't have the receipt for the order, the return can be started by scanning the item directly."))
- Remove the ENTER STORE button on the POS launch page ([Activating the Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_retail_cloud_pos_app.htm&release=264.0.0&type=5 "Scan a QR code to turn on the POS app on your device for the first time. Make sure you have CMS environment access and a POS device with the TestFlight app installed."))
- Product Cell Configurations - Interstitial, Inventory, and BOPIS ([Configuring Product Display Labels](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_product_display_labels.htm&release=264.0.0&type=5 "Select which product identifiers can be shown throughout the Point of Sale (POS) app to help confirm the items in an order for a faster and more efficient checkout process."))
- Corp Transfer Cancellation at Store ([Managing Inventory: Corporate Transfers (CTS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_corporate_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences."))
- Warning for Invalid Carton
- Item Not On File Report ([Product Not on File Report](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_product_not_found.htm&release=264.0.0&type=5 "Generate reports for products that didn't originate from a product feed import in Point of Sale and were manually added by a store associate."))

## Bug Fixes

**Cart**

- User getting "Unable to retrieve cart" prompt while delete return product
- Without enabling "Billing address same as Shipping address" toggle, Shipping and billing address still reflects the same with logged in customer
- When Quantity drop down is enabled in PDP, try to add any one fulfillment in cat and then add another fulfillment multiple time to cart, the cart icon shows count wrongly
- App not asking "Reset tender" while changing the country once partial payment done
- While changing online to instore fulfillment, the product price is not updated correctly in cart page

**Offline**

- Product deltas feed logs showing incorrect record count
- Product delta feed does not complete when file record count >=100

**Order**

- UI issues in Order details screen when placed an order with Notes and Tip

**Quotes**

- Suspend cart filter "By Store/Date" is not open when default store as "All Stores"

**Receipt**

- Exchange transaction type is mismatching in Receipt and mail
- When send mail from offline mode, Getting "method not implemented"

**PDP**

- User not logged in goes to product search to add a product to cart and gets a Scan EPC popup
- PDP interstitial rendering UI issues in no receipt return flow

**Crashes**

- Crash fixes around location permission pop up
- Crash fix when adding large quantity of a product more than maximum integer value in create purchase order flow

**Printers**

- Unable to connect the virtual printer
- When manually connecting to printers in DM, only require printer model selection for Epson (non-fiscal)

## Open Issues

**Return**

- In NRR flow while searching and selecting a product variant in the PDP interstitial, Product ID label is not getting updated with variants. (#43694)
- In NRR flow the return price is editable when a product is found through scanning or productId entry but not when searching through catalog (#43692)
- In no return receipt flow, modified price is not updated in order history (#43573)

**Failed order**

- Terminal gift card: In the case of failed order submission for a cart with gift card as product, if the user terminates the app prior to selecting 'Ok' on the order failure error message, the gift card transaction will not get reverted (#43716)

**Order**

- When an order is placed for a product with price correction, POS app includes the original price in the order information. Currently, the original price is not captured correctly if it is an In-Store order. (#43769)

**UI**

- Customer search page is loading duplicate when click on Customer icon multiple times (#43465)
- Error message of cash drawer not detected prompt is not visible in return confirmation page when there is already quiz popup (#42908)
- \[iPhone\] In return cart page there is a gap between UPC number and Color (#43081)
- \[iPhone\] In No return receipt screen bottle deposit label & quantity dropdown overlapping when user change quantity (#43803)
- \[iPhone\] In active till screen "Register name, Amount, Till & Status are displaying values with not full text and ending with dots (#43717)
- In Purchase & Manage gift card pop-up window in-between month and year Slash symbol(/) not displaying properly (#43719)
- Quantity dropdown is still showing in return details screen even total item quantity is 1 (#43720)
- \[iPad pro 6th generation\] Bill display texts are missing in cash calculator screen (#43699)(#44125)

**Inventory**

- In ASN report flow, If a reason is already selected for a product then unable to select custom reason (#43459)
- Counted Quantity is replaced (not incremented) when scanning products after resuming paused cycle count batch (#43707)
- Pallet Id status is not showing correctly when a ASN with multiple pallets is paused/resumed multiple times. (#44273)

**Omni**

- Return UI checks both items when one is selected for return, If items were added as different fulfillment and updated to be same fulfillment on Cart (#43508)

**Crash**

- Crash happens when user navigates deep into PDPs through recommendations and goes back multiple times (#43569)

**Receipt**

- Tax PS tag is showing instead of Tax value when placed order with TAS product (#43644)