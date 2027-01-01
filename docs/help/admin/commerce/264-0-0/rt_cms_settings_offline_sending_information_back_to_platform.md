---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f4dd59c4aa451093a9cd271dfa85edc167b684c432882768a95c0fc364d76f3
title: Sending Information Back to Platform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_sending_information_back_to_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_sending_information_back_to_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d1377e54eafc0e0828714e080e36469d6e36d118e27bdcc46399bb41c098a4a
description: The Point Of Sale (POS) app syncs offline orders to the platform after a network connection is established, allowing you to maintain accurate order records.
products:
  - Commerce
release: "264"
---
# Sending Information Back to Platform

The Point Of Sale (POS) app syncs offline orders to the platform after a network connection is established, allowing you to maintain accurate order records.

After you perform transactions offline, the POS app needs to sync the orders back to Point of Sale. The app shows “x Orders Pending” in the top right corner of the Cart.

![Offline Orders Cart Screen with Pending orders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_cart_screen_order_pending.png)

Similarly, if the Adyen terminal has any transactions stored, they're forwarded after the terminal connects to the network. The terminal shows a currency bill with an arrow to indicate that it has pending orders to sync.

![A Pending Order with a Currency Bill and Left-Pointing Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_pending_synced_order.png)

## Verifying All Orders Placed Offline Sync to Platform

If there are any offline orders that haven't synced yet or failed to sync, they show on the screen. A message at the top also shows the last sync date of offline orders.

## Finding an Order Placed Offline

As soon as the app goes online, it syncs the orders with the Point of Sale Platform.

## View the order in the Order History screen

If your order isn't found, go to the Offline Orders / Pending Orders deep link. View your order here and the status. Tap **Retry** to sync the order with Point of Sale manually.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If it still doesn't sync, contact Salesforce Customer Service.