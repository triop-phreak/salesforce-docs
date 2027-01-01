---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daf7c8c49e9793bf77ba9b6bc57d44dd8cca00c4eb0e086198d87a1046e1e7fd
title: B2B Commerce Search and Auto-Correction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_typo_tolerance.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_typo_tolerance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5a59926b6bfa8254e7acd07b01800bd5afdc417f976157280d9d95c586311c0
description: Auto-correction, or typo tolerance, helps customers find the products that they’re looking for when they inadvertently enter incorrect search terms. Typo tolerance corrects suggestions by matching and returning terms similar to the terms entered in a query. For example, if a customer mistypes shert in the search bar of a site that sells apparel, typo tolerance can suggest terms like shirt.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# B2B Commerce Search and Auto-Correction Management

Auto-correction, or typo tolerance, helps customers find the products that they’re looking for when they inadvertently enter incorrect search terms. Typo tolerance corrects suggestions by matching and returning terms similar to the terms entered in a query. For example, if a customer mistypes shert in the search bar of a site that sells apparel, typo tolerance can suggest terms like shirt.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Commerce Search matches prefixes against standard fields to return results. Prefix matching is enabled by default for all stores starting in Summer’25, and it can be disabled by contacting Salesforce support. Typo correction is enabled by default for Commerce Search, but it’s executed as a secondary search function. The secondary search updates the search phrase to include candidate corrections and then repeats the search. You can’t disable typo tolerance.

When a customer initiates a term search:

- The initial filter and search phrase execution occur simultaneously, and then Commerce Search determines if the term exists in the catalog.
- If Commerce Search finds the original search term, it returns the results. The results are based on the match between the prefix entered and an existing prefix in the standard fields. Prefix matching is applied only for terms that are three to seven characters long.
- Typo tolerance isn’t applied when a user searches for a SKU.
- If no results are found for a search term, Commerce Search internally initiates a typo correction search and finds the closest match to the original term in the catalog.
- Using the corrected term, Commerce Search runs the search again and returns any results.
- To improve search efficiency, the language analyzer filters out certain common words, known as stop words. For example, in the search phrase “the best pizza in New York,” the language analyzer filters out the stop words “the” and “in,” allowing the search engine to focus on “best,” “pizza,” and “New York.” Stop words vary from language to language.

Keep these considerations in mind for Commerce Search, typo tolerance, auto-correction, and Einstein Search suggestions.

- Stemming is supported. Commerce Search delivers results for any matches to a word’s stem, for example, coffees finds coffee and running returns run.
- Commerce Search provides typo tolerance and auto-correction only when it finds terms that differ by one or two letters or numbers from the original term. For example, searching for coff results in the corrected term coffee. But searching for cof provides no results because it takes more than two letter corrections to reach coffee.
- Typo tolerance looks for the closest match within two corrections of the original term that returns results.
- Typo tolerance applies to tokens with three or more characters. For example, if a customer query for XY-1234 doesn’t return an exact match, typo tolerance searches for the closest match to the second token, 1234, but not the first, XY.
- Typo tolerance looks for replacement terms before filters or entitlements are applied. Typo tolerance thus doesn’t guarantee a specific replacement for a misspelled or not found term, even when candidate terms are within the two correction distance.
- Search uses the exact one or two correction distance from the original term only when looking for corrections in non-localized terms.
- When searching localized terms, the original term is first analyzed using regular search functions. Depending on the localization language, analysis can include stemming searched terms and potential corrections, resulting in terms of shorter length.
- If a localized, misspelled term can’t be properly stemmed, the distance between the term and the stem of its corrected spelling can be greater than two corrections. This scenario can result in some longer misspelled words not getting corrected.
- Einstein Search suggestion uses different algorithms from Commerce Search typo tolerance or auto-correction. Einstein Search suggests type-ahead options only after the site builds up enough search history to use as a reference input.

#### See Also

- [Considerations for Product Searchability](https://help.salesforce.com/s/articleView?id=commerce.comm_search_considerations.htm&release=264.0.0&type=5 "As you configure search for your B2B Commerce storefront, keep these considerations in mind.")