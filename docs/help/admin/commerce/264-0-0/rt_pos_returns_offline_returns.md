---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a88a1c8978b11a1ffbc1f47b5936fb42ff93ab04f859f30238b4ec35971608b6
title: Offline Returns in the POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_offline_returns.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_offline_returns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51a99a1c6e943f8e17ed1e19978c3ea0bcb6748c0bc68cc7e7e0746925406063
description: The POS app allows orders to be returned in offline mode. An order can be returned by scanning the order receipt or if the user doesn't have the receipt for the order, the return can be started by scanning the item directly.
products:
  - Commerce
release: "264"
---
# Offline Returns in the POS App

The POS app allows orders to be returned in offline mode. An order can be returned by scanning the order receipt or if the user doesn't have the receipt for the order, the return can be started by scanning the item directly.

## Prerequisites

- Modern POS App Build:
    - Receipt Return - 5.12.2 or above
    - No Receipt Return - 6.5.4 or above
- Platform Support: iPhone & iPad
- Offline Mode should be enabled and supported. See [POS Offline Support](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_store_settings_pos_offline_support.htm&release=264.0.0&type=5 "Continue operating the POS app if the device isn't connected to WiFi or Ethernet, or your internet service is down. Sync the POS app data after you're back online.").
- Integration Prerequisites: Return Policy must be configured in CMS. See [Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.").

## Known Issues & Restrictions

- Adyen terminals are needed for credit card refunds offline.
- Refund fees aren’t supported offline.
- Products not on file can't be returned offline.
- You won't be able to return an order that hasn't synced with the backend yet.
- You won't be able to apply the order's tax-exempt status in an offline return. The exempted amount can be applied as a part of the product price override.
- Cash and Referenced Credit Card are the only refund options available offline today.
- If returning a product that was part of an order taxed at a specific rate based on a taxable amount threshold, and the product price doesn't surpass this threshold, the originally applied tax can't be added, and needs to be part of the product price override.

- **[Configure Offline Returns for CMS and Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_offline_configure.htm&release=264.0.0&type=5)**  
    Enable returns and exchanges in the POS app using app configurations. Use app settings to control return reasons, supported exchanges, and determine default item selection on the refund screen. To allow unreferenced refunds and offline credit card refunds, configure Adyen with maximum offline refund amounts.
- **[Offline Returns POS App Flow](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_offline_pos_flow.htm&release=264.0.0&type=5)**  
    This feature is used by a store associate when a customer wants to return products. The associate launches the Return deeplink and initiates a return by scanning the barcode on the receipt provided by the customer or scanning the item directly if no receipt is provided.