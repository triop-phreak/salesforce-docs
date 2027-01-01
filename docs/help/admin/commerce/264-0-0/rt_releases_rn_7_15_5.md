---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 108a2f8f168da00dd8f2fc00b9b21add921e3264aef4ca6cc5aff73be6bc6ec2
title: Release notes for Modern POS Version 7.15.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_7_15_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_15_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1dce11e68e2163f6f3c0ca5788fd397c8700747aebdd50d3e1a3ff3fb6fd429
description: Release notes for Modern POS Version 7.15.5, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 7.15.5

Release notes for Modern POS Version 7.15.5, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all the previous releases. The exact release version is 7.15.5 r23835. The earlier production release is [Release notes for Modern POS Version 7.14.5](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_14_5.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 7.14.5, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Tipping with Adyen and Credit Cards [Support Tipping on Adyen Terminals](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tipping_adyen_terminals.htm&release=264.0.0&type=5 "Allow customers to provide tips during checkout using Adyen terminals in the Retail Cloud Point of Sale (POS) app, which enhances the payment experience.")
- Purchase Order Generation Standard flow + Smart Recommendation [Purchase Order](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_purchase_order.htm&release=264.0.0&type=5 "Point of Sale's Purchase Order (PO) features ‌enable merchants to manage inventory, track purchases, and arrange timely delivery of goods. They provide a record of transactions and help streamline the procurement process by outlining the terms and conditions of the purchase. Merchants may use POs to communicate their specific requirements to suppliers, including product details, delivery dates, and pricing agreements.")
- 360 Inventory View [Inventory Overview in POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_view_product_inventory.htm&release=264.0.0&type=5 "View inventory at the item or variant group level, and based on inventory buckets.")
- BOPIS better search screen
- Error handling at cart, gift card and other areas [Error Handling and Feedback capture](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_error_handling_feedback_capture.htm&release=264.0.0&type=5 "The Point of Sale (POS) app provides an option to see additional details of an error and send feedback and additional details about the error in case of any order and cart actions failure. The data sent as part of failure reporting is used for analyzing the POS app failures to further improve the robustness of the POS app. Store associates can enter ‌comments as feedback and it'll be posted and visible on CMS. These errors are analyzed periodically by Salesforce. Customers interested in this feedback can also view it in our CMS.")
- Enhancements to Blind / Manual Inventory Receiving
- Custom PS tags support for WineDirect
- Inventory Receiving Enhancements [Managing Inventory: Blind Receivings](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_blind_receiving.htm&release=264.0.0&type=5 "Allow stores to receive products without requiring an Advance Shipping Notice (ASN) in Point of Sale.")
- Corp/Store to Store transfer enhancements : missing fields [Managing Inventory: Corporate Transfers (CTS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_corporate_transfers.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to align with regional demands and preferences.")
- Packing slip for STS [Managing Inventory: Store to Store (STS) Transfers](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.")
- Localization support for es\_MX
- Improvisation to finance flow when the decision is on hold / soft decline
- Enhance Adyen Transaction verification checks to eliminate order errors
- Enhance logic to eliminate gaps in EJ transaction numbers
- Check app permissions feature [Check Point of Sale App Permissions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_pos_app_perms.htm&release=264.0.0&type=5 "Check the status of the Point of Sale (POS) app permissions. Review a list of all the permissions required by the app to fully function and are prompted to approve any permission that is not authorized.")
- Offline Vitals

## Bug fixes

- Missing transaction numbers when offline switch happens after login
- UI issue in app permission page (iPod)
- No sales rep selected during Multi tender sales
- Some hardware related bug fixes

## Open Issues

- Tenders - Even if card option is not selected as tender for the register, app will still be able to take card transaction
- Purchase Order - If the number entered in the quantity field of the product to be added or edited for order is gigantic (for eg.100000000000000), app will crash
- Offline Tax - In offline mode, if the calculated tax amount contains a fractional cent amount, user may need to add an additional cent after adding a full order total payment in multi-tender.
- Offline Daily Transaction Limits - If the daily transaction limit has not been reached, card payments can be initiated in multi-tender even if that amount will cause the limit to be exceeded.
- Offline Login - If configured to use a 3rd party to authenticate, user may be presented with an inconsistent user experience when attempting to log in.
- Device Manager - Unable to disconnect from a connected Epson Fiscal printer.
- Device Manager - In a 1:1 topology with multiple payment terminals added, multiple payment terminals can falsely be selected as the disconnected is not properly updated.
- Device Manager - Zebra scanners may have issues with discovery and disconnection.
- Device Manager - Intermittent Issue where the coupon Code entry field in Cart Screen doesn't capture the scanned id.
- Adyen Terminal Display - When list price is less than sale price of a product, the display on the Adyen terminal shows the list price.