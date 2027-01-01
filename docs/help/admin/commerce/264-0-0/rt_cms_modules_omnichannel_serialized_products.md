---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 744d4cce9e6c80296d15f5461ffb63450c3e0897aec8333568e7065e60ec6249
title: "Omnichannel: Serialized Products"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_omnichannel_serialized_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_serialized_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4521ff1f2f3a761937a434b9819b03bce05f6b6b12bb442db25ee68ea4324867
description: Configure store associates to record serial numbers for serialized products within the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Omnichannel: Serialized Products

Configure store associates to record serial numbers for serialized products within the Point of Sale (POS) app.

## POS app supports serialized products for all in-store fulfillment types.

If a serialized product is added to the cart, users are prompted to enter or scan its serial number. This feature is available for in-store-related fulfillment types such as In Store, Ship to Home From Current Store, and Pickup From Current Store. As the serial number will be assigned during fulfillment, not order placement, for online fulfillment types, we don't request the number during checkout.

For information on managing serialized products in inventory, consult the articles provided in this [section](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage.htm&release=264.0.0&type=5 "Point of Sale inventory management provides a lightweight inventory management system that will allow you to manage inventory across stores, online, and digital warehouses.").

## Prerequisites

- Modern POS App Build: 10.3.1 or greater
- Platform Support: iPhone and iPad
- Offline Support: No