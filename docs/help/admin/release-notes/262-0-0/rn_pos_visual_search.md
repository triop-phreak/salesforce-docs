---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 599af614e3cbc496b4a3e9e770550f367de22af228e924d0df426a64152096fd
title: Fulfill Orders Faster with Visual Product Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_visual_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_visual_search.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60d19e0648507506687bdd9a3881286615eb3fe6417c1939a962aa540e47f969
description: Search for products by capturing photos with the POS device camera instead of relying on text and barcodes. This visual approach speeds up product identification during order fulfillment for omni-channel orders, reducing errors and helping store associates locate items more quickly and accurately.
products:
  - Cross Cloud
release: "262"
---
# Fulfill Orders Faster with Visual Product Search

Search for products by capturing photos with the POS device camera instead of relying on text and barcodes. This visual approach speeds up product identification during order fulfillment for omni-channel orders, reducing errors and helping store associates locate items more quickly and accurately.

**Where:** This change applies to Point of Sale.

**How:** To turn on visual search, go to **CMS | Integrations | Custom Connectors** and configure the Visual Search and Visual Search Upload SPIs. To access visual search on the POS, go to **Apps | Modules | Search** and turn on Enable Visual Search.

![Customer Connectors screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_visualsearch_spis.png) ![Search Modules screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_visualsearch_configs.png)

#### See Also

- [_Salesforce Help:_ Set Up Visual Search on the Point of Sale App (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_setup_visualsearch.htm&language=en_US)
- [_Salesforce Developers:_ Visual Search SPI (can be out of date or unavailable during preview)](https://developer.salesforce.com/docs/commerce/retail-cloud/references/visual-search-spi?meta=Summary)