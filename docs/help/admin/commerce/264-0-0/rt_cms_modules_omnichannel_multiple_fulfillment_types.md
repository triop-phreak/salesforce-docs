---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a96f3c5bcc5a0bd1553d8beb873b769b21834e5eca843be2c4a881884fd0c922
title: "Omnichannel: Multiple Fulfillment Types per Cart"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_omnichannel_multiple_fulfillment_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_multiple_fulfillment_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49ed39058a38751c6c13a565cddd22302ecf4b3b379b439d791b15c90671ef50
description: Allows items in the cart to have multiple fulfillment types in a single order with Point of Sale's Omnichannel solution.
products:
  - Commerce
release: "264"
---
# Omnichannel: Multiple Fulfillment Types per Cart

Allows items in the cart to have multiple fulfillment types in a single order with Point of Sale's Omnichannel solution.

## Prerequisites

- Modern POS App Build: 8.4.0 or later
- Platform Support: iPad & iPhone
- Offline Support: no

## Turn on Omnichannel Mixed Cart in Point of Sale CMS

Add mixed cart mode to Point of Sale CMS so customers can select multiple order fulfillment types within a single shopping cart.

1. Go to **Store Management > Store Settings > Store Fulfillment**.
2. Under **Omni Settings**, select the pencil icon to show the window.
3. Turn on **Enable mixed cart mode**.
4. Configure the fulfillment types by referring to [Omnichannel: Enable Omni Settings](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_enabling_omni_settings.htm&release=264.0.0&type=5 "Set up Omnichannel fulfillment options in CMS so that your store associates can fulfill orders from the Point of Sale (POS) app."). ![The Enable Mixed Cart Mode setting turned on in the Omni Settings section of Retail Cloud.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_omnichannel_mixed_cart_mode.png)

If the merchant has many fulfillment options but doesn't support Mixed Cart, set up a deep link to access any of the available fulfillment options. For more information, refer to [Omnichannel: Single Fulfillment Type per Cart](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_single_fulfillment_type_per_cart.htm&release=264.0.0&type=5 "Set the default fulfillment type in Point of Sale CMS to make sure orders work if a merchant can't support different fulfillment types in one cart.").

If the merchant supports Mixed Cart but has certain Omnitype combination restrictions in the POS cart, refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_fulfillment_type_combination_rules.htm&release=264.0.0&type=5 "Configure fulfillment combination rules in Point of Sale CMS to prevent incompatible order types.") for configuration instructions.

## POS App Flow for Multiple Fulfillment Types

See how POS handles multiple fulfillment types for items in a cart.

After items are added to the cart, the store associate can change the fulfillment type, pickup location, and fulfillment location of items on the screen.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Fulfillment Type UI on the cart cell is based on the Retaul Cloud CMS settings.![The Multifullfillment Types UI in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_omnichannel_pos_app_multifulfil_ui.png)

The fulfillment type can be changed by selecting the dropdown and selecting any other value from the dropdown.

**Fulfill From Location** can be changed for applicable items by selecting Fulfill From. The store associate can select either **Auto Route** or a location (store or warehouse) as the fulfillment location.![The Fulfill from location option in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_omnichannel_fulfill_from_location.png)

If "**Enable only one pickup location per order**" is enabled but all items in the cart don't share the same pickup location, the app provides the option for a bulk change to a single location![The Update Pickup Location window in the POS App.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_omnichannel_pickup_location.png).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The bulk change feature is only available for app builds 9.4.1 or later. For app builds before 9.4.1, associates shall manually adjust the pickup location for each item.

## Omnichannel Mixed Cart Known Issues and FAQs

View known issues, restrictions, and frequently asked questions (FAQs) for Omnichannel and how it operates with Point of Sale.

### Reporting Errors

Fulfillment type of "Ship to Home From Current Store" or configuring "Ship to Home" with a default fulfillment location as "Current Store" can label products as "IN\_STORE." This is because the product is in-store and shipped from the current store to the customer, thus fulfilling the product from the current store.

If this causes reporting errors, you can consider setting the default fulfillment location as "Auto Route."

### Can I configure the return tender policy to prioritize specific tenders first for mixed cart and mixed tender transactions?

Currently, there's no way to configure the return tender policy to prioritize specific tenders. The system will process return tenders in the same order as the original payments were made.

### What happens if a customer quickly returns part or all of a mixed cart order before leaving the store? Does it behave like a normal return?

Yes, this is handled as a regular return. Because Point of Sale is the order controller, the system keeps a copy of the order. Any Ship-to-Home items can be returned because the system doesn't track if the order is fulfilled. If the merchant doesn't configure the Complete Order SPI, the system will automatically locate the order and permit the return. However, if merchants want more control over this, setting up the full Order SPI is recommended.