---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e40579aa544ea39d4f22b52d617b31bc3a872d69d77052fbc0368d44614b35e
title: Improve Product Search Result in Japanese
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_improve_product_search_results_in_japanese.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_improve_product_search_results_in_japanese.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf35e242293ed1a22210a236c757db5ffb4ba501583794ebd1614ff3a5c3471d
description: You can now enable a new language analyzer for Japanese locales in B2C Commerce. The new analyzer supports advanced methods for search query tokenization. This enhancement provides more relevant search results for product searches in the Japanese language. It also reduces the merchandising effort to optimize storefront search for Japanese locales. For example, setting up additional synonyms and search dictionary entries.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improve Product Search Result in Japanese

You can now enable a new language analyzer for Japanese locales in B2C Commerce. The new analyzer supports advanced methods for search query tokenization. This enhancement provides more relevant search results for product searches in the Japanese language. It also reduces the merchandising effort to optimize storefront search for Japanese locales. For example, setting up additional synonyms and search dictionary entries.

**How:** To enable the new analyzer, in Business Manager, select **site** | **Merchant Tools** | **Search** | **Search Indexes** | **Language Options**. Select Japanese-Improved as the language analyzer for Japanese locales. An index rebuild is NOT required after this update. To change the analyzer setting requires the permission to update a Business Manager Search Indexes module.