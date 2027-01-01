---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc14f11fd1e592aca49e0c26c00b767e22a7ca97f238930f396ff50fb7589f1
title: Recommended Keyword Rule Sorting Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommended_keyword_rule_sorting_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommended_keyword_rule_sorting_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe989d81b989972658124ef0df890f7c9bf412f7d4813f78a622b39845a5f7d3
description: The B2C Commerce SiteGenesis keyword sorting rule represents best practices for creating a keyword sorting rule.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Recommended Keyword Rule Sorting Order

The B2C Commerce SiteGenesis keyword sorting rule represents best practices for creating a keyword sorting rule.

The order in which sorting rules are applied by default in the SiteGenesis application are as follows:

1. Explicit category placement: Assign a position for a product in the results returned for a category. This is only used when a customer is navigating to a page and not for keyword searches. The category position isn't overridden by any of the sorting rules listed below.
2. Explicit product placement: Assign the Search Placement attribute for any product to values of 1-8 (NLA - Top Featured). Explicit product placement takes priority over sorting rules 3–6.
3. Explicit search rank: Assign in the Search Rank attribute for any product a value of _low,_ _medium,_ or _high._ Explicit search rank takes priority over sorting rules 4–6.
4. Availability ranking: Let the availability of an item influence its position in the search results, so that out of stock items appear at the end of the search results. Availability ranking takes priority over sorting rules 5–6.
5. Text relevance: Boost the importance of certain attributes, so that if a search term is found in that attribute it's treated as more significant than other fields. For example, if you boost product name, then if the term is found in the product name it's treated as more important than if the term is found in a long description. Text relevance takes priority over term frequency.
6. Term frequency: if all sorting is removed and no sorting rules are configured, results are returned based on the frequency of the query term in the indexed fields of the document.

The Show Orderable Products Only preference completely removes unavailable products from search results. You can also remove individual unavailable products from the search results.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The sorting rule assigned to the root category of the navigation storefront catalog is used unless you specify a sorting rule in your call to the Search pipeline in the Internet Store Markup Language (ISML) template for your site.