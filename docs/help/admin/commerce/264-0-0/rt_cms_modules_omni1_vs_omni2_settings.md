---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84bc1a5c6a2c3d1d54ab4c1dc28448730f99fbbec39bcbf950323cc24ff7ae38
title: Omni V1 vs Omni V2 Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_omni1_vs_omni2_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omni1_vs_omni2_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5030bf087971d5ac6429c3fe0025fc7d59153ac8722b4db7da9be37c70f55c3
description: Understand the differences between Point of Sale Omni v1 and v2 settings.
products:
  - Commerce
release: "264"
---
# Omni V1 vs Omni V2 Settings

Understand the differences between Point of Sale Omni v1 and v2 settings.

## Feature Summary

  
| Feature | V1 | V2 |
| --- | --- | --- |
| Mixed Cart | Supported | Supported |
| Default Order Type | Supported | Enhanced |
| Default In-Store Fulfillment Type | Supported | Enhanced |
| Online Order Fulfillment Modes | Supported | Not Supported |
| Delivery Date | Supported | Supported |
| Fulfillment Type Switch | Supported | Supported |
| Fulfillment Type at Item Level | Supported | Supported |
| Setting Transaction Order Type | Supported | Supported |
| Changing Order Type | Supported | Supported |
| Scanning Items Automation | Supported | Supported |

## Mixed Cart

V1 Setup Details: **Apps > Modules > POS > Cart > Mixed Cart**

This setting enables mixed fulfillment types in the same cart.

V2 Setup Details: **Store Management > Store Settings > Store Fulfillment > Omni Settings > Enable Mixed Cart Mode**

If this setting is enabled, the store associate can select multiple fulfillment types (that are enabled) for a single order. If it is disabled, then the default fulfillment type will take precedence.

## Default Order Type

V1 Setup Details: **Apps > Modules > POS > Cart > Default Order Type**

This setting specifies whether the default order type is online or in-store.

V2 Setup Details: **Store Management > Store Settings > Store Fulfillment > Omni Settings > Is Default**

This setting allows you to select which fulfillment type is the default when processing orders.

## Default In-Store Fulfillment Type

V1 Setup Details: **Modules > POS > Cart > Default In-Store Fulfillment Type**

This setting sets the default in-store fulfillment type.

V2 Setup Details: **Store Management > Store Settings > Store Fulfillment > Omni Settings > Is Default**

This setting allows you to select which fulfillment type is the default when processing orders.

## Online Order Fulfillment Modes

V1 Setup Details: **Modules > POS > Cart > OnlineOrderFulfillmentModes**

This setting allows you to select supported fulfillment methods for online orders and a default fulfillment mode.

V2 Setup Details: This option doesn't exist in Omni V2.

## Delivery Date

V1 Setup Details: **Modules > POS > Cart > HasDeliveryDateForOnlineOrder**

When enabled, the app will ask the user to select a date and time for the delivery of the online order.

V2 Setup Details: **Store Management > Store Settings > Store Fulfillment > Omni Settings > Ask for delivery date**

If this option is checked, the customer will have the option to select a delivery date for their order.

## Fulfillment Type Switch

V1 Setup Details: **Modules > POS > Cart > EnableFulfillmentTypeSwitch**

When enabled, a product's fulfillment type can be switched from in-store to online and vice versa on the cart screen.

V2 Setup Details: **Store Management > Store Settings > Store Fulfillment > Omni Settings > Fulfillment type picker on app**

This setting will allow the user to switch the type of fulfillment for a mixed cart.

## Fulfillment Type at Item Level

V1 Setup Details: **Modules > POS > Cart > CartItemFulFillmentOptions**

This setting allows the user to select a fulfillment channel and method on the item level. For each item in the cart, the user can select from a dropdown of fulfillment options.

V2 Setup Details: **Store Management > Store Settings > Store Fulfillment > Omni Settings > Enable Mixed Cart Mode**

When this is enabled, the store associate can select multiple fulfillment types (that are enabled) in a single order. If it is disabled, then the default fulfillment type will take precedence.

## Setting Transaction Order Type

V1 Setup Details: **Deep Link > Store Associate > Set Transaction Order Type**

This deep link sets the online transaction order type.

V2 Setup Details: **Deep Link > Store Associate > Select Fulfillment Type (Order Type)**

This deep link is used to select a fulfillment type when mixed cart is disabled.

## Changing Order Type

V1 Setup Details: **Deep Link > Store Associate > Change Order Type**

This deep link sets the order type as either in-store or online.

V2 Setup Details: **Deep Link > Store Associate > Select Fulfillment Type (Order Type)**

This deep link is used to select a fulfillment type when mixed cart is disabled.

## Scanning Items Automation

V1 Setup Details: **Deep Link > Store Associate > Express Checkout**

This will bring the user to a page where they can scan products to be checked out at the counter (store associate app only).

V2 Setup Details: This feature is available in Omni V2 and uses the same deep link configuration as Omni V1.