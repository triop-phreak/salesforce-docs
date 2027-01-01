---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3796ffe47104212f80db82f83a821e11c9f0890e13e9795b8ea749ea2b5a3ebf
title: Article Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_search_algorithm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_search_algorithm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36dc76aff27f9bb45460cb63423ff0890db503d188da230403f197a4e5af9090
description: How search works for knowledge articles depends on your use of search options, search terms, wildcards, and operators. Salesforce Knowledge search uses the same custom search algorithms that are available throughout Salesforce, which include mechanisms such as tokenization, lemmatization, and stopword lists, to return relevant search results.
products:
  - Service Cloud
release: "264"
---
# Article Search Results

How search works for knowledge articles depends on your use of search options, search terms, wildcards, and operators. Salesforce Knowledge search uses the same custom search algorithms that are available throughout Salesforce, which include mechanisms such as tokenization, lemmatization, and stopword lists, to return relevant search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Many factors influence the order in which articles appear in the results list. Salesforce evaluates your search terms and your data to move more relevant matches higher in your list of results. Some of these factors include:

- Operators—When you don’t specify an operator in your article search, the search engine determines the best operator to use.
    
    Many searches use “AND” as the default operator. When you search for multiple terms, all the terms must match to generate a result. Matching on all terms tends to produce search results that are more relevant than searches using the “OR” operator, where matches on any of the search query terms appear in the results.
    
    If the search engine doesn’t return any results that match all the terms, it looks for matches using the “OR” operator. With the “OR” operator, the search engine boosts documents that contain more terms from the search query, so that they appear higher in the results list.
- Frequency—This algorithm calculates the frequency with which a term appears within each article. The algorithm then weighs them against each other to produce the initial set of search results.
- Relevancy—Articles that are frequently viewed or that are frequently attached to cases appear higher in the results. Article ownership and recent activity also boost an article in the results list.
- Proximity of Terms—Articles that contain all the keywords in a search are ranked highest, followed by articles with fewer keywords, followed by articles with single keyword matches. Terms that are closer together in the matched document, with few or no intervening words, are ranked higher in the list.
- Exact Matches—Matches on exact keywords are ranked higher than matches on synonyms or lemmatized terms.
- Title Field—If any search terms match words in an article title, the article is boosted in the search results.
- Token Sequence—If the search term is broken up into multiple tokens because it contains both letters and numbers, the system boosts results based on the same sequence of tokens. That way, exact matches are ranked higher than matches on the tokens with other tokens in between.

#### See Also

- [Promote Articles in Search Results](https://help.salesforce.com/s/articleView?id=service.promoted_search_terms.htm&release=264.0.0&type=5 "Associate keywords with knowledge articles to optimize search results in Salesforce Knowledge. Users who search for these keywords by pressing Enter (Windows) or Return (Mac) see the article appear first in their search results.")
- [Search Articles and External Sources on the Knowledge Tab](https://help.salesforce.com/s/articleView?id=service.knowledge_tab_search.htm&release=264.0.0&type=5 "Use a single search to find all your resources at once.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")