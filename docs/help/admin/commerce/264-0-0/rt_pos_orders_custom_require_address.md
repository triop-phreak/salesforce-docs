---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9bb2b460747976a7d0c67c9695b06c43b5ca624f350307dc18ca75d893a6697
title: Require Billing Address for Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_custom_require_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_custom_require_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41d524c7e41cc68b11474ae413e1a0a10d4f7a107085725228a7a9e1a69f10c6
description: Configure POS to require a billing address before completing an order. Requiring a billing address ensures you have complete customer information for all transactions. This configuration is managed within the CMS. Streamline your checkout process and maintain accurate records by enforcing this requirement.
products:
  - Commerce
release: "264"
---
# Require Billing Address for Orders

Configure POS to require a billing address before completing an order. Requiring a billing address ensures you have complete customer information for all transactions. This configuration is managed within the CMS. Streamline your checkout process and maintain accurate records by enforcing this requirement.

- Modern POS App Build: 8.9.1 or above
- Platform Support: iPad and iPhone
- Offline Support: Yes, however, the POS app has to be online at least once to fetch the above data in order to work in offline mode.

To configure the billing address for orders:

1. In CMS, go to **Apps** | **All**.
2. Edit a selected app config.
3. Go to **Modules** | **Cart**.
4. Under Show billing address for orders, configure this flag based on these options:
    1. Never - Billing address will not be required to complete the order.
    2. Always - Billing address will be mandatory to complete the order.
    3. Online Only - Billing address will be mandatory if any item in the cart has a fulfillment type of "Online" which includes Ship to Home, Pickup Later with autoroute, and Try at Store. ![The show billing address options in the CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_require_address_options.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note There is an existing configuration flag on CMS to configure the billing address, this property is in process of deprecation and should not be used onwards.![CMS flag to configure the billing address.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_custom_require_address_flag.png)