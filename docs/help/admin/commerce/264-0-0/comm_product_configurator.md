---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f8ef7a9299927baf5570fead4346fe4fcec3648669278ed57dfb9cc42d31422
title: Configurable Products and Bundles for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9efcb062020fd05a9c5e7c12ce1470df17ce5d462965c4e9dff7ad03e0a5c380
description: Offer configurable products and bundles so that buyers can customize their purchase to their exact specifications. The total price of the product or bundle updates dynamically based on the buyer’s selections.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configurable Products and Bundles for B2B Stores

Offer configurable products and bundles so that buyers can customize their purchase to their exact specifications. The total price of the product or bundle updates dynamically based on the buyer’s selections.

- Configurable Products: Buyers can customize a product by using dynamic attributes. For example, for a custom industrial cable, they specify length, gauge, and coating.
- Configurable Bundles: Buyers build a custom package by choosing from required and optional items in a bundle. For example, a Work From Home Kit can include a mandatory chair with optional add-ons such as a standing desk or monitor. As buyers select items, the bundle price updates in real time.

To offer configurable products or bundles in your B2B store, first set up the product configurator. For configurable products, configure dynamic attributes for the products in Revenue Cloud. For configurable bundles, create the configurable bundles in Revenue Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Configurable bundles work only with standard products. To ensure your bundle is configurable, avoid adding subscriptions, nested bundles, variation parents, or product sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Promotions, attribute-based adjustments, and bundle-based adjustments aren't supported for configurable subscriptions at any stage including purchase, amendment, renewal, or cancellation.

- **[Set Up Product Configurator for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_product_configurator_setup.htm&release=264.0.0&type=5)**  
    Use the product configurator to offer configurable products and bundles to your buyers. To set up the product configurator, configure Revenue Cloud features, permissions, sharing settings, and advanced pricing. Then, create a configurator flow, assign it to your store, and republish your store.
- **[Create Configurable Bundles in a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_configurable_bundles.htm&release=264.0.0&type=5)**  
    Create configurable bundles that buyers can customize. Define required and optional items, define rules, and enable real-time pricing updates.
- **[Create Configurable Products with Dynamic Attributes in a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_configurable_products.htm&release=264.0.0&type=5)**  
    Create products that buyers can customize based on specific attributes, such as size, color, material, or technical specifications. Unlike product variations, dynamic attributes update pricing dynamically as buyers make their selections without requiring separate SKUs for every combination.