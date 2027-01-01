---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc45bd392e184322a0a4e7cf8962baf87858fa70a81b823500e3e261e4906f66
title: Enable Express Checkout in POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_checkout_express.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_express.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2ed7e5f5c20d6afb5ae606f989a8ba3f771f0d0cd0b690b5548590792ffc2ca
description: Speed up customer checkouts with Express Checkout in the POS app. Configure express checkout with a deep link, by manually adding items, or a quantity picker. Associates can scan items directly into the cart, handle errors, and complete orders efficiently.
products:
  - Commerce
release: "264"
---
# Enable Express Checkout in POS

Speed up customer checkouts with Express Checkout in the POS app. Configure express checkout with a deep link, by manually adding items, or a quantity picker. Associates can scan items directly into the cart, handle errors, and complete orders efficiently.

- Modern POS App build: 5.1.0 or above
- Platform Support: iPhone & iPad
- Offline Support: Yes

## Configure Deep Link from Layout

1. Configure a deep link to access express checkout on the POS app.
2. Create a layout or use a pre-existing one.
3. Select a cell.
4. Add **Deeplink** | **Store Associate** | **Express Checkout**.

## Configure Manually Adding Items to Cart

Point of Sale also supports an option where you can add items to the cart directly from the search page. Products with no variations are added to the cart directly. However, if a product has variations, tapping Add to Cart leads the associate to the PDP where the user has to select the product variation.

1. Configure a Search Layout.
2. In your app config, go to **UI** | **Search Layouts** | **Edit Search Layout**.
3. Turn on the flag, Show Add to Cart Button.
4. Click **Save**.

## Configure Quantity Picker

When you add an item to your cart, you have the option to customize its quantity selection. This allows you to streamline the process by scanning just one item and then adjusting the quantity, instead of scanning multiple identical items.

1. In CMS, go to **Store Management** | **Store Settings** | **OMS**.
2. Expand **Advanced**.
3. Turn off the flag, Treat Each Item As Separate Line Item.

## Scan Items to Cart in POS

When the store associate clicks on the Express Checkout deep link, the app navigates to the bar code scan screen. Now, the store associate can scan items and add them to the cart.

## Handle Errors in POS

When the store associate scans an item that is not available in the feed, the app shows the error message accordingly.

## Add Items Manually in POS

If Show Add to Cart Button is turned on, on the search page, you see an Add to Cart button at the bottom of each product cell. If Treat Each Item As Separate Line Item is turned off, after an item is added to the cart, you can edit its quantity.

## Complete Orders in POS

Once the store associate scans the item(s), they can move to the cart by clicking Go To Cart at the bottom or the cart icon on the navigation bar. This completes the order. When you tap Checkout, the credit card tender flow will be initiated by default, prompting the customer to present their card on the terminal. If a customer wants to use a different tender method, tap the Multi-Tender tile on the screen.