---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4203dd582915902b71e05dff00aa98448054a02c5ba63541018f690725496b6
title: Perform an Offline Search in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_operations_offline_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_operations_offline_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c83d62ee22f6dc6b50d23c4f0c9140cadde8811b55c57c70953d9c0e11294b3f
description: Search for products in the Point of Sale (POS) app and add them to the cart even if other features aren’t online.
products:
  - Commerce
release: "264"
---
# Perform an Offline Search in Point of Sale

Search for products in the Point of Sale (POS) app and add them to the cart even if other features aren’t online.

No configuration is needed in CMS. The app continues to support the search screen from the existing Search deep links configured in the CMS.

## Prerequisites

- Modern POS App Build: 7.8.x and later
- Device Support: iPhone & iPad

## POS Application Flow

The store associate can open the Search Screen from the deep links configured on the layouts or by selecting the search bar on top of the layouts.

The Search Screen allows the store associate to search for products from the offline database. The POS app returns the products which have the search query in the title.

Because PDP isn't available offline, you can add the product to the cart in the POS app by having **Add to Cart** for each product listing in the search results.

![The POS app showing the results of an offline search.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_operations_offline_search.png)

## Known Limitations and Restrictions

There are a few limitations of the offline Search Screen as compared to the online scenario:

- The search bar isn't available on the Home page layout in offline mode. Use deep links to open product search on the app.
- No sort or filter capability.
- No Wishlist or Review capability.
- No support for searching deep links based on a facet query. All search deep links are directed to a text-based search only.
- No ability to go to the PDP by tapping on the products.
- No support for an empty search results layout.
- Offline search is based on the product title alone and won't use the search configuration from the CMS.