---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07145f883581b4a54962b2a234317153c1b74a0db4f5160697ef3409a0cbdfc7
title: Release notes for Modern POS Version 8.10.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_8_10_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_8_10_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2526ee9224bb82f99a021ecb8fb2ff96692c8002a63536088bfd7484a0409f09
description: Release notes for Modern POS Version 8.10.1, including feature enhancements, bug fixes, and open issues.
products:
  - Commerce
release: "264"
---
# Release notes for Modern POS Version 8.10.1

Release notes for Modern POS Version 8.10.1, including feature enhancements, bug fixes, and open issues.

## Overview

This release supersedes all of the previous releases. The exact release version is 8.10.1 r24947. The prior production release is [Release notes for Modern POS Version 8.9.1](https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_8_9_1.htm&release=264.0.0&type=5 "Release notes for Modern POS Version 8.9.1, including feature enhancements, bug fixes, and open issues.").

## Feature Enhancements

- Update the default omni fulfillment type UI selection for only one transaction in Omni V2 Deeplink ([Omnichannel: Single Fulfillment Type per Cart](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_single_fulfillment_type_per_cart.htm&release=264.0.0&type=5 "Set the default fulfillment type in Point of Sale CMS to make sure orders work if a merchant can't support different fulfillment types in one cart."))
- Pickup Info capture on cart via Layout ([Set Up a Pickup Information Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_pickup.htm&release=264.0.0&type=5 "Configure the Pickup Information layout in the CMS to collect essential details from customers picking up orders, ensuring a smooth and secure in-store experience. Customizable fields enhance data accuracy and streamline the pickup process."))
- Verifone payment integration ([Verifone Payments Onboarding](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_payment_onboarding.htm&release=264.0.0&type=5 "This article goes over the onboarding steps for using the Verifone Payments terminals with Point of Sale."), [Verifone Payments](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_payments.htm&release=264.0.0&type=5 "Perform a sale using a Verifone Payments terminal integrated with Point of Sale."), [Verifone Payments: Feature Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_feature_support.htm&release=264.0.0&type=5 "View a comprehensive list of supported features for Verifone Payments integration with Point of Sale, so you can decide if it fits your business needs. See which POS versions support transaction payment capture, terminal payment cancellation, refunds, and other functions."))
- Fulfillment Combination Rules restriction for Omni V2 Cart ([Omnichannel: Single Fulfillment Type per Cart](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_single_fulfillment_type_per_cart.htm&release=264.0.0&type=5 "Set the default fulfillment type in Point of Sale CMS to make sure orders work if a merchant can't support different fulfillment types in one cart."))
- Suspend Cart and Quotes to use CMS default filters ([Suspend & Resume Carts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_process_suspend_cart.htm&release=264.0.0&type=5 "The Point of Sale platform supports a feature that allows store associates to save a cart and resume and complete it later. By saving a cart, the totals, discounts, customer information (including shipping/billing addresses), and shipping methods will be put on pause until the associate chooses to resume it."), [Create and Manage Customer Quotes](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_create_manage_customer_quotes.htm&release=264.0.0&type=5 "Merchants can create and track customer quotes on the POS app. Each quote has a unique number and includes customer information. Store associates can work with customers on merchandise and pricing, either in-store or over the phone, and then email the quote for review or print it on A4 paper. Customers can save the quote, delete it, or complete the checkout process."))
- Not on File tax calculation on receipt and order logs
- Show Reward Code in Customer profile UI Screen

## Bug Fixes

- Cart
    - Gift card cash out reversal failure
    - EPC prompt fix when Send Sale Fulfillment is selected on cart
    - Reset Tender popup doesn't show when Omni UI is configured as Toggle or Radio button
    - Allow pickup later as fulfillment change for Special items
    - Shipping option resets when a in store item is added in cart for logged in user
    - Billing address was missing in tlog json when order is placed
- Signup
    - phone number entered during customer signup shows up incorrect on profile screen
- Offline
    - Not able to see transaction discount on offline order receipts
- Inventory Management
    - Duplicate item error fix in Store to Store Transfer flow
    - Missing Product Details when manual item quantity popup shows up for Cycle Count
- Order
    - Scan Receipt Return Id fix on Order Search Layout
    - Zip code UI label update on Order Search filter screen
    - Update Order status label on order details screen to be consistent between order history list and order details screen
    - Fix additional zeros in amount in order logs
- Quiz
    - Pass the Cart Id value as OrderId when checkout quiz is submitted.
- Quotes
    - Register Id doesn't show up on quote details screen
    - Fix Quote search for customer phone number filter
    - When performing a search based on a particular filter and then open a different filter screen and then canceling, the criteria for the current search is being cleared from the filter.
    - When opening a the store/date filter screen, changing the storeId or dateRange and then cancel the query, when coming back to the filter screen, the filter screen shows the modified values instead of the current query.
    - When clearing the value entered in storeId field, the registerId field is being cleared, but the user can still select a registerId from the previous search query.
- Reports
    - Hourly report shows incorrect time window on UI
- Receipt
    - Parsing optimization for all ps tags
    - Fix to print correct receipt for exchange order
    - tax ps tag fix for exchange order when tax is $0.00
- PDP
    - Recommendation section doesn't show when variants selection is done rapidly
    - Show multiple barcode configured on PDPV2
- Crashes
    - Crash fix for customer quiz layout
- Printers
    - Auto disconnect star printer for 1:N topology if configured with a USB or BLE scanner

## Open Issues

- Offline
    - Incorrect error shows up when tried to send order email in offline mode (#43091)
- UI
    - Reconcile button overlaps with till status label on iPhone screens (#43090)
    - Extra spacing for return items in Omni V1 Cart UI (#43081)
    - NRR items with Bottle Deposit overlaps with quantity label on return screen (#43083)
    - When adding products via PDP with non-in-store fulfillment type the cart icon does not increment the product count. (#42412)
- Cart
    - Default Shipping method is not set during exchange flow when ship to home item is added(#43055)
    - Omni V2 - Cloning a Custom Made item does not clone the fulfillment type(#43070)
    - Omni V2 - Custom Made defaulted to Ship to Home causes add to cart error if online item present in cart (#43067)
    - Omni V2 - Not able to change fulfillment type on PDP if default is set and app blocks adding more items because of fulfillment combination restriction (#43117)
    - Omni V2 - Try at Store should not be allowed with Custom Made items in Cart (#43060)
    - Entered Shipping address populates billing address even when **Billing address is same as Shipping** toggle is disabled. (#42290)
- Suspend Cart
    - When configuring the deeplink on CMS for Saved Carts History, and selecting Default customer to **All Customers** and Default Store to **All Stores**, app is unable to open the **By Store/Date** filter. (#43144)
- Order
    - **Could not detect if the drawer opened** cash drawer error doesn't show up on thank you screen when order success quiz is configured. (#42908)
    - Reset Tender popup shows up randomly when order return flow is initiated. (#42900)