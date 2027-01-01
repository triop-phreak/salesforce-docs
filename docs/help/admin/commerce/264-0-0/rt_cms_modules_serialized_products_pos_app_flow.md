---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6412404409892b5cea539047632fa09a8340ff70bb94c43e19bdd68c424cb4a
title: Serialized Products POS App Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_serialized_products_pos_app_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_serialized_products_pos_app_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 100ebdfd30c8361856dacd8ebbf41c49cc7f4a0844f84dfb860c17aad7965aae
description: View how the Point of Sale (POS) app works with goods that have assigned numbers.
products:
  - Commerce
release: "264"
---
# Serialized Products POS App Flow

View how the Point of Sale (POS) app works with goods that have assigned numbers.

## Store Associates are Prompted to Enter a Product's Serial Number in These Scenarios:

- On the Product Display Page (PDP) for in-store fulfillment
- If scanning the product with a device or external camera
- If changing the fulfillment type the cart.

## Product Display Page (PDP)

If a serialized product with an in-store fulfillment type is added to the cart from the PDP, the associate is prompted to enter or scan the serial number before it can be successfully added to the cart.

## Cart

If a serialized product with an online fulfillment method is added to the cart, you can change its fulfillment method to any other option, whether in-store or online. Switching to another online method won't trigger a prompt for the serial number. However, switching to an in-store method prompts for the product's serial number.

If you add a serialized product with an in-store fulfillment option to your cart, you can only change its fulfillment option to another in-store method. This restriction ensures proper tracking of all serialized products, as online fulfillment doesn't require a serial number.

To switch from in-store to online, remove the item from your cart and add it again with the fulfillment method from the Product Detail Page (PDP). Afterwards, the product's serial number is listed as an attribute detail.

## Scanning

If a serialized product is scanned with the device's camera or an external scanner, and the associate taps Add to Cart, they'll be prompted to enter or scan the serial number before it can be successfully added to the cart.

## Reporting

Serialized products have their information logged in the TLogs, with their serial numbers recorded under the attribute "serialNumber."![Serialized product number showin in TLogs output file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_reporting_serialnumber_attribute.png)

## Known Issues & Restrictions

- Serialized items in the cart are not supported with a quantity picker. Each serialized product added will create its own line item. To add more, you'll need to manually add it from the PDP or scan it.
- Currently, the POS app doesn't validate serial numbers.