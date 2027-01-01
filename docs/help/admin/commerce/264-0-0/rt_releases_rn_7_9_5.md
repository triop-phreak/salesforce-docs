---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f487582b7b29068100a21caac2ca46b2052c13263469843a55cb8fdd23bd76a2
title: Release notes for Modern POS Version 7.9.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_7_9_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_9_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a798ba37721d43230f0ec54fb04adc426bc4e206c61a525e2128a66cafb709ee
description: Release notes for Modern POS Version 7.9.5, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 7.9.5

Release notes for Modern POS Version 7.9.5, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all the previous releases. The earlier production release is 7.8.5

## Feature Enhancements

- Offline Mode
    - Empty feed API Response handling and not clear the offline DB
    - Transaction discount recalculation on quantity change
    - Display discount reason on line item level
    - Support for offline No Sale activity in EJ
- [Applying Manual Discounts & Price Corrections in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_discounts_corrections.htm&release=264.0.0&type=5 "Efficiently manage pricing adjustments and errors at checkout using manual discounts and price corrections in the POS app. Discounts can be applied, for instance, to damaged items. You can also set checks and manager approval rules to limit the changes that associates can make. Configure these settings in CMS before using them in the POS app."): Increase price outside of a discount in Online and Offline
- [Subtotal and net subtotal](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_net_subtotal.htm&release=264.0.0&type=5 "Show the net subtotal (subtotal after discounts) in the summary sections across the POS app and in paper and email receipts. With CMS settings, control the display text for net subtotal and subtotal and decide to hide or show subtotal and net subtotal in the POS app.") support in cart summary sections and receipts
- Europe Fiscal
    - Austria Zero transaction Receipt
    - Duplicate receipt identification with tag in receipt
    - Portugal Fiscal restrict offline printing and other fixes
    - Italy remove lottery code from return flow
- Close all mPOS tills support in POS
- Customer lookup for returns
- Display shipping fees on order receipts
- Device manager UI updates for network error vs backend failures

## Bug fixes

- Manager approval bug fix in offline mode
- QR code screen display on launch and on Reset new installation ID is shown
- iPhone UI issues on suspend cart and quote flow
- Incorrect sales attribution being passed for orders sometimes
- Improved messaging for staging configs
- Vital fixes to show card reader details
- Reprint receipt print to show correct associate name
- Return+Exchange user flow in iPod issue
- NRR items scanned becomes order number

## Open Issues

- Revert the order if the fiscal printing fails
- Lottery code is asked more than once for a Gift Card order flow scanned using iPad Camera (#32027)
- Epson Italy Printing receipt is failing when for particular orderTotal from backend (#32596)
- For EPC Only store in Return/exchange flow user gets "Product not found" for EPC product scan (#32509)
- Store skipping transaction numbers in EJ
- Order detail page shows Order status section with Payment method twice in iPhone/ iPod (#31167)