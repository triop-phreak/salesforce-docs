---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abf754bc8c672680f53be2d02f0ebad810002d02acee23f728ead14d598e6ef9
title: 23.10 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_10_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_10_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0e0ed0db3703036dc3ecf3de39cdc193f2221c98cbcb6f1391c1a730375e423
description: The B2C Commerce 23.10 release occurs September 28, 2023 through Oct 31, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.10 Release

The B2C Commerce 23.10 release occurs September 28, 2023 through Oct 31, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Enable Temporary Baskets for Immediate Order Requests](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_enable_temporaty_basket.htm&release=264.0.0&type=5)**  
    You can now create temporary baskets for immediate order requests in B2C Commerce. For example, a shopper uses a Buy Now option to purchase an item. The temporary basket, which has a limited lifetime of 15 minutes, is populated with all the data required to ready the basket for checkout without affecting the regular shopper basket.
- **[Update Main Product Variants for a Bundled Line Item](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_enable_bundled_main_product_variant_selections.htm&release=264.0.0&type=5)**  
    You can now update a main product variant in a bundled line item. This change allows shoppers to select a main product variant when adding a bundled line item to a cart. For example, a product bundle contains a belt and a T-shirt. The T-shirt is a main product with red, blue, and green variations. When the shopper adds the product bundle to a basket, the belt and T-shirt are added as bundled items, and the shopper can select a T-shirt color, one of the T-shirt variants. Previously, the API didn’t support selecting a main product variant when a main product was included in a line item bundle.
- **[Renew eCDN Certificates in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_renew_ecdn_certificates_in_business_manager.htm&release=264.0.0&type=5)**  
    You can now use Business Manager to auto-renew up to five proxy zone eCDN certificates per realm. The new feature simplifies the annual renewal for eCDN certificates. If you use custom certificates, you can easily switch to auto-renewing certificates in the Business Manager UI. When you create a CDN zone, you can select to use eCDN Managed certificates.
- **[Get Einstein Recommendations for Large Product Catalogs](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_use_commerce_cloud_einstein_with_large_product_catalogs.htm&release=264.0.0&type=5)**  
    Commerce Cloud Einstein now generates recommendations for product catalogs that exceed 3 million product SKUs. Einstein Product Recommendations enable you to create and manage recommenders and assign strategies that predict the most relevant products to promote to individual shoppers.
- **[Insulate B2C Commerce Against Rogue Queries](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_elastic_search_query_limit.htm&release=264.0.0&type=5)**  
    Elastic search queries configured in Business Manager or using the `customer_search` and `order_search` APIs are now limited to 200 thousand results. Queries for results greater than 200 thousand time out. Limiting the elastic search results helps insulate your B2C Commerce Instance from rogue queries. If you use the APIs, run queries with a smaller offset to avoid a timeout.