---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 039ab30aadf31722175f678bd7508148b1300941a76a2b4d5260429834443a50
title: "Omnichannel: Single Fulfillment Type per Cart"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_omnichannel_single_fulfillment_type_per_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_single_fulfillment_type_per_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0113d0fbd96a53a6588a05ea0aad188c1e64625c46c8a941ce75d0cee0b0b6b7
description: Set the default fulfillment type in Point of Sale CMS to make sure orders work if a merchant can't support different fulfillment types in one cart.
products:
  - Commerce
release: "264"
---
# Omnichannel: Single Fulfillment Type per Cart

Set the default fulfillment type in Point of Sale CMS to make sure orders work if a merchant can't support different fulfillment types in one cart.

- Modern POS App Build: 8.4.0 or later
- Platform Support: iPad & iPhone
- Offline Support: No

If a merchant can't support different fulfillment types in a single cart, then the configured default fulfillment type takes precedence. For example, if "In Store" is the default, then all the orders will get processed as in-store unless otherwise indicated. But what happens to the other fulfillment types that were enabled?

The store associate can still change the fulfillment type with a deep link but it only allows a single fulfillment type for a cart. Even if the deep link is configured, it'll be overridden if Mixed Cart is enabled.

## CMS - Configuration and Setup

To set the deep link for single fulfillment:

1. In CMS, go to **Layouts Pages \\> All Layouts**.
2. Create or edit an existing layout.
3. Create or edit an existing cell.
4. In the toolbar on the right, go to **Deep Link \\> Store Associate \\> Select Fulfillment Type (Order Type)**.
5. Select **SAVE** or **PUBLISH NOW**.

## Apply Change to Next Transaction Only

For app builds 8.10.1 and later, the store associate can update the fulfillment type to all transactions or just the next transaction in the POS app. For example, "In Store" is set as the default in the Omni V2 settings and the store associate selects "Pickup Later" to apply to the next transaction. The product added to the cart automatically has a fulfillment type as "Pickup Later" and the subsequent transaction reverts to the default, "In Store".

To set the fulfillment type for the next transaction only:

1. In CMS, go to **Store Management \\> Store Settings \\> Store Fulfillment**.
2. Under **Omni Settings**, select the pencil icon to show the window.
3. Disable **Enable mixed cart mode**.
4. Save your changes and relaunch the app.
5. Tap the **Select Fulfillment Type (Order Type)** deep link.
6. Check **Apply change to the next transaction only**.

## Omnichannel POS App Flow

Configure order fulfillment types with Omnichannel in the Point of Sale CMS.

The store associate launches the configured Change Fulfillment Type deep link and the app shows all configured types on the UI. Those fulfillment types that aren't able to be set as default from the CMS won't appear in this list. After the changes are saved, the PDP and the cart screen add items to the cart with the selected type.

### Apply change to the next transaction only

- If checked: The selected fulfillment type change will only be applicable for the next order placed in the app. If the app is killed and relaunched before the order is placed, then it reverts to the CMS default fulfillment type.
- If not checked: The selected fulfillment type change will be applicable to all subsequent orders. The app persists with the selected fulfillment type even after relaunching.

If the deep link is configured and launched in the app without enabling the Omni Fulfillment in the CMS, the app shows an error message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This deep link is only recommended for merchants who don’t have Enable mixed cart mode turned on and want to place one or a certain order with a different fulfillment type other than what is configured in the CMS. The app shows an error message if the Omni fulfillment settings aren’t enabled or Omni mixed cart mode is enabled if this deep link is launched.