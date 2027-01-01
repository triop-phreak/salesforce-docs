---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 027ac33a35c5c54ee7d18ff03912ce31a9d0505deb779cce9c3e083b483f1d79
title: Release notes for Modern POS Version 7.14.5
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_7_14_5.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_14_5.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea3963ba6d33bcd24ff9443f3333929c3f5ad352705ea92c2e64022a2ffd3b9f
description: Release notes for Modern POS Version 7.14.5, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 7.14.5

Release notes for Modern POS Version 7.14.5, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all the previous releases. The exact release version is 7.14.5 r23703. The earlier production release is [Release notes for Modern POS Version 7.13.5.](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_7_13_5.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 7.13.5, including feature enhancements, bug fixes, and open issues.")

## Feature Enhancements

- Device Manager Phase III - Refactor Barcode scanner and cash drawer workflows and connectivity mechanisms
- Offline Non merchandizing SKUs -[Non-Merchandise SKU](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_non_merchandise_sku.htm&release=264.0.0&type=5 "POS enables you to configure non-merchandise SKUs, such as postage stamps and gift certificates, to meet your business needs. You can also configure the checkout rules that apply to these items. Control if these items are discountable or taxable, and set other rules.")
- Ability to accept serial number as an optional parameter - [Supporting Serialized Products for Sales & Returns](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_serialized_sales_returns.htm&release=264.0.0&type=5 "Point of Sale provide features to support the sale and return of serialized products. When a serialized product has been added to a cart or returned, users is prompted to scan or manually enter the product's serial number.")
- Integration with EasyPost API for Store fulfillment
- Custom Roles for POS App and customizable Manager Override Permissions - [Point of Sale CMS Store Associate Custom Roles](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_roles.htm&release=264.0.0&type=5 "Create custom roles for store associates in Point of Sale CMS so that you can establish approval policies."), [CMS Store Associate Approval Policies](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_associate_approval_policies.htm&release=264.0.0&type=5 "Control which features and roles in Point of Sale CMS require approval.")
- UI Enhancements for Product Bundles -[Configure Product Bundle Deep Links](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_deep_links_product_bundle.htm&release=264.0.0&type=5 "Point of Sale product bundles are packages of related products or services offered together at a discounted price. This can encourage customers to buy more, providing convenience and value. Product bundles can be ingested as a feed or authored in the CMS.")
- Cart checkout flow rework for iPods and iPhones - [Configuring & Customizing Cart Options on POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_custom_cart_options.htm&release=264.0.0&type=5 "Add features that appear on the right side panel of the POS app, such as overrides, void cart, tax-exempt, and so on.")
- Fiserv Mexico with signature requirements for credit card orders - [Set Up Order Receipts for Mexico Requirements](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_receipts_mexico.htm&release=264.0.0&type=5 "The Modern POS app supports Mexico's requirements when printing a receipt of a credit card transaction.")
- Store associate feedback CTA for additional error details - [Error Handling and Feedback capture](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_error_handling_feedback_capture.htm&release=264.0.0&type=5 "The Point of Sale (POS) app provides an option to see additional details of an error and send feedback and additional details about the error in case of any order and cart actions failure. The data sent as part of failure reporting is used for analyzing the POS app failures to further improve the robustness of the POS app. Store associates can enter ‌comments as feedback and it'll be posted and visible on CMS. These errors are analyzed periodically by Salesforce. Customers interested in this feedback can also view it in our CMS.")
- Order History Details screen UI enhancements
- Support of Adyen Diagnosis API to validation connection to terminal
- Lottery code capture using customer info layout for Italy region
- Pay By Link UI enhancements

## Bug fixes

- Block pickup instore products when fulfillment type is online
- Portuguese translations fixes on order receipt
- Disable adding of Multiple credit card on multi tender screen for Fiserv payments
- Bank Deposit amount being cleared after scanning of Bank deposit tag
- EJ transactions number fixes for logout, login, perform sale actions
- Allow order submission when order total is equal to offline session transaction limit
- Unable to scroll to printer instruction in iPods/iPhones
- pass cardType property in refund flows for Fiserv payments
- Not on file toggle support in Blind receiving
- Optimizing store area goals network calls
- Remove submission of associate feedback with generic error message

## Additional fixes from Customer UAT

- Pay By Link InStore UI enhancement. Removed an additional manual step needed to begin payment verification.
- Added support for providing manual option to bypass when QR Cash Drawer state is undetermined
- Bug fix for printing two alteration receipts and throwing **ERR-ILLEGAL** error.

## Open Issues

- Alterations Receipts: Epson TM-T88V Printer might show an **ERR-ILLEGAL** error. This does not block the printing. User can retry and the print should succeed.
- Pay by link(In-Store and Remote): Order status stays pending after the app switches offline to online (if the register went offline while POS is checking payment status)
- Pay by link(Remote): Requires preGenerateOrderIdAndUseAsCartId flag to be enabled in CMS. This feature will not work unless flag is enabled.
- Alterations: The alteration price is missing on the product cell in the cart (did not show up in NL, but showed up in FR)
- Offline: App shows **Network error** in offline mode when invalid credentials are used when reconciling till.
- Offline: Consecutive foregrounding and backgrounding of POS while printing may cause the app to crash
- Offline: If internet it lost after app termination, users will be unable to login if SSO is configured
- Device Manager: APG IP Cash Drawer connection fails.
- Device Manager: Not able to delete connected terminal and printer until they are disconnected.
- Device Manager: Unable to scan products after app kill and relaunched for Epson printer with connectivity 1:N in offline mode
- Device Manager: If the printer is turned off prior to termination without disconnecting via Device Manager, POS may crash on launch
- Device Manager: When printing multiple gift receipts with the printer in an error state (no paper, cover open, etc), POS does not properly display the error.
- Device Manager: For connected **Epson Accessory** barcode scanners, after POS termination the user will need to delete their printer and reconnect to reestablish connection to scanner.
- Device Manager: For Zebra scanners, discovery is provided from Device Manager. Turned on devices will not be shown in Device Manager until discovery is triggered (top right icon).
- BOPIS Pack: Unable to pack BOPIS order when serial number is provided for optional serial number entry type
- Order History: App and emails doesn't show serial number information
- Corp transfer: Barcode scan screen freezes when scanned bar code is not valid or quantity reaches the limit
- iPhone UI: Long associate names are partially displaying in dashboard on iPhone screens.
- Serial Number Products: Not able to close the serial number entry popup when item is scanned from the camera or external barcode scan.