---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c941ce81e5831d8f3aa7c6d1aef510e840b18fed1b6ec0ec296a35d31d8a5d91
title: Improved SFRA Support for "No Search Hits" Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/sfra_rn_release5_0_no_hit_search_support_pd.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.sfra_rn_release5_0_no_hit_search_support_pd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c704f61c991b4e25cddd579445df5143cf0e0a19dd10f12f744581a8cb073f2
description: We improved SFRA support for analytics tracking "no search hits" results when the page cache is enabled.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improved SFRA Support for "No Search Hits" Analytics

We improved SFRA support for analytics tracking "no search hits" results when the page cache is enabled.

**Why:** Previously, if page caching was enabled, some "no search hits" results were missed and not tracked. This issue was resolved by adding the `<isobject object="${pdict.apiProductSearch}" view="none">` tag to the [resultsCount.isml (requires login)](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/blob/master/cartridges/app_storefront_base/cartridge/templates/default/search/resultsCount.isml) template.