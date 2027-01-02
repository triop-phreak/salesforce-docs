---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8578eb77e95bec21175cf1049d93ec8f9cb77133592a1cd3c88fd5a03f793a4
title: Search Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-search/apex-namespace-search.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cd930227235ec624d12a15ccbc4496ee165d06d99af4e26b5eee4520f59eafa
products:
  - Salesforce Platform
---

# Search Namespace

The `Search` namespace provides classes for getting search results and suggestion results.

The following are the classes in the `Search` namespace.

-   **[KnowledgeSuggestionFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/knowledgesuggestionfilter/apex-class-search-knowledgesuggestionfilter.md#knowledgesuggestionfilter-class)**  


    Filter settings that narrow the results from a call to `System.Search.suggest(searchQuery, sObjectType, options)` when the SOSL search query contains a KnowledgeArticleVersion object.

-   **[QuestionSuggestionFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/questionsuggestionfilter/apex-class-search-questionsuggestionfilter.md#questionsuggestionfilter-class)**  


    The `Search.QuestionSuggestionFilter` class filters results from a call to `System.Search.suggest(searchQuery, sObjectType, options)` when the SOSL `searchQuery ` contains a `FeedItem` object.

-   **[SearchResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/searchresult/apex-class-search-searchresult.md#searchresult-class)**  


    A wrapper object that contains an sObject and search metadata.

-   **[SearchResults Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/searchresults/apex-class-search-searchresults.md#searchresults-class)**  


    Wraps the results returned by the `Search.find(String​)` method.

-   **[SuggestionOption Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/suggestionoption/apex-class-search-suggestionoption.md#suggestionoption-class)**  


    Options that narrow record and article suggestion results returned from a call to `System.Search.suggest(String, String, Search.SuggestionOption)`.

-   **[SuggestionResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/suggestionresult/apex-class-search-suggestionresult.md#suggestionresult-class)**  


    A wrapper object that contains an sObject.

-   **[SuggestionResults Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-search/suggestionresults/apex-class-search-suggestionresults.md#suggestionresults-class)**  


    Wraps the results returned by the `Search.suggest(​String, String, Search.SuggestionOption)` method.


**See Also**  


-   [find(searchQuery)](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/search/apex-methods-system-search.md#findsearchquery)
-   [suggest(searchQuery, sObjectType, suggestions)](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/search/apex-methods-system-search.md#suggestsearchquery-sobjecttype-suggestions)

