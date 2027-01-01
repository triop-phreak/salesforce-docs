---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 020a58a056183bf50e0823a8b3aac31cfa97a77419b55cccdf0ae9d56cb4c66c
title: Configure Tariff Rates in Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_tariff_surcharges_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1101155915c17482f30f5a0b5f044c5d82b1fa13bc204fb5d8951ad904a28095
description: Set a percentage-based tariff rate in Point of Sale CMS to apply at the order level during checkout.
products:
  - Commerce
release: "264"
---
# Configure Tariff Rates in Point of Sale CMS

Set a percentage-based tariff rate in Point of Sale CMS to apply at the order level during checkout.

1. In CMS, go to **Store Management** | **Store Settings** | **Tariffs**.
2. Enter a percentage value in the Tariff Rate (tariffRate) field.![The tariff rate field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_tariff_surcharges_configure_rate.png)
3. Save your changes.
4. Open the POS app and add products to the cart. The tariff charges are displayed in the cart summary (1).![The POS app shows a tariff surcharge on an order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_tariff_surcharges_configure_pos.png)

#### See Also

- [_Salesforce Help:_ Managing Tariff Surcharges in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges.htm&release=264.0.0&type=5 "Manage tariff surcharges in the POS app so merchants can consistently apply them and shoppers have a clear understanding of the impact on their purchases. The POS dynamically calculates the tariff based on the order subtotal and updates the amount as items are added or removed. The tariff appears as a separate charge, distinct from the subtotal and tax.")
- [_Salesforce Help:_ Print Tariff Surcharges on Receipts](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_tariff_surcharges_print.htm&release=264.0.0&type=5 "Configure Point of Sale CMS to show tariff surcharges on printed receipts.")