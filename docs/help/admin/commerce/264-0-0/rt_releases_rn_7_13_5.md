---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0584adb3d068598adef93c02af4e5e3f4e0ac5ca78366f5ae8d772ceff304f47
title: Release notes for Modern POS Version 7.13.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_7_13_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_13_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28b4b664e7b396be2326ddef71ff25c9024e69acef6cf3a1104f8f72aeb8537d
description: Release notes for Modern POS Version 7.13.5, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 7.13.5

Release notes for Modern POS Version 7.13.5, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all the previous releases. The exact release version is 7.13.5 r23582. The earlier production release is [Release notes for Modern POS Version 7.11.5.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_11_5.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 7.11.5, including feature enhancements, bug fixes, and open issues.")

## Features Enhancements

- Device Manager Phase II Refactoring Printer workflows across Epson and Star
- Edit order to avoid prompting for tenders when a deposit is involved and payment not required
- Quantity enhancement on Special Items
- Invoice printing for Spain based on Customer Info Layout
- Endless Aisle order support
- Adyen Pay by Link - In-Store & Remote Selling - [Pay by Link (PBL) Overview](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_overview.htm&release=264.0.0&type=5 "Point of Sale's POS app offers Pay by Link functionality with two distinct payment flows. The In-Store Payment flow lets customers pay right away by scanning a QR code with their phone. The Remote Payment flow lets customers get an email link to pay later. Both payment flows are supported by Adyen and Verifone payment gateway terminals.")
- Default ship to store for online fulfilment mode
- Mark online order items on print receipt
- Non merchandizing SKUs (Online connectivity scenarios only) - [Non-Merchandise SKU](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_non_merchandise_sku.htm&release=264.0.0&type=5 "POS enables you to configure non-merchandise SKUs, such as postage stamps and gift certificates, to meet your business needs. You can also configure the checkout rules that apply to these items. Control if these items are discountable or taxable, and set other rules.")
- Bottle Deposit Fees
- Fiserv Software update requirement
- Manual receipt search in order history for Portugal - [Viewing Order History on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_view_history.htm&release=264.0.0&type=5 "The POS app allows store associates to query the order history to list orders. Store associates may choose from several filters to narrow down the search. This screen may be accessed through a deep link. This article will go over the configuration needed to implement this feature as well as an overview of the app flow.")
- Adyen virtual receipt to include tax exempt
- Loyalty rewards as a Tender in cart options
- Custom tags for store properties to be supported on Receipts
- Wishlist and other product carousels UI consistency enhancements
- When printer topology is 1:N, printer selection interstitial will be shown when completing cash transactions

## Bug Fixes

- Order without customer profile Option to Retry ad Void Cart to handle the failure.
- Fiserv CardType Not Present in Order XML
- One Login - Unable to login in offline mode Issue
- First and Last Name Incorrect for Try-At-Store Orders
- Tax Exempt value is wrong in Offline
- GC doesn't get removed when switched to offline
- Offline receipt missing customer address
- Hide Add to cart for product bundles
- Manual capture for online orders fix

## Open Issues

- Pay by Link - Failed orders shown as ‘Unknown - Pending in CMS’
- Pay by Link  Till calculation is incorrect if order is partially returned more than once
- iOS 12 support has been removed in this build (will be added back in 7.14.5)
- Customer profile gets cleared in the from navigate back from order details screen