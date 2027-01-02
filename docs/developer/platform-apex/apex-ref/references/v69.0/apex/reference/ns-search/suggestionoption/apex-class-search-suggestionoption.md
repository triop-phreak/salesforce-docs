---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 987179546d3cd4ffb991de0b73f1625b92e2f4d57d0255a772890b4b84851fba
title: SuggestionOption Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-search/suggestionoption/apex-class-search-suggestionoption.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-search-suggestionoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5986c88e3b81a1cf896fd753ff11f27411757d666910997677b293c64bae77a
products:
  - Salesforce Platform
---

# SuggestionOption Class

Options that narrow record and article suggestion results returned from a call to `System.Search.suggest(String, String, Search.SuggestionOption)`.

## Namespace

[Search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-search.md#search-namespace)

## SuggestionOption Methods

The following are methods for `SuggestionOption`.

-   **[setFilter(knowledgeSuggestionFilter)](#setfilterknowledgesuggestionfilter)**  


    Set filters that narrow Salesforce Knowledge article results in a call to `System.Search.suggest(String, String, Search.SuggestionOption)`.

-   **[setLimit(limit)](#setlimitlimit)**  


    The maximum number of record or article suggestions to retrieve.


### setFilter(knowledgeSuggestionFilter)

Set filters that narrow Salesforce Knowledge article results in a call to `System.Search.suggest(String, String, Search.SuggestionOption)`.

#### Signature

`public void setFilter(Search.KnowledegeSuggestionFilter knowledgeSuggestionFilter)`



#### Parameters

-   **_knowledgeSuggestionFilter_**: Type: [KnowledgeSuggestionFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/knowledgesuggestionfilter/apex-class-search-knowledgesuggestionfilter.md#knowledgesuggestionfilter-class) An object containing filters that narrow the search results.

#### Return Value

Type: void

#### Usage


```apex
Search.KnowledgeSuggestionFilter filters = new Search.KnowledgeSuggestionFilter(); 
filters.setLanguage('en_US'); 
filters.setPublishStatus('Online'); 
filters.setChannel('app'); 

Search.SuggestionOption options = new Search.SuggestionOption(); 
options.setFilter(filters); 

Search.SuggestionResults suggestionResults = Search.suggest('all', 'KnowledgeArticleVersion', options); 

for (Search.SuggestionResult searchResult : suggestionResults.getSuggestionResults()) {     
  KnowledgeArticleVersion article = (KnowledgeArticleVersion)searchResult.getSObject();   
  System.debug(article.title); 
} 
```

### setLimit(limit)

The maximum number of record or article suggestions to retrieve.

#### Signature

`public void setLimit(Integer limit)`



#### Parameters

-   **_limit_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The maximum number of record or article suggestions to retrieve.

#### Return Value

Type: void

#### Usage

By default, the `System.Search.suggest(String, String, Search.SuggestionOption)` method returns the 5 most relevant results. However, if your query is broad, it could match more than 5 results. If` Search.SuggestionResults.hasMoreResults()` returns `true`, there are more than 5 results. To retrieve them, call `setLimit(Integer)` to increase the number of suggestions results.


```apex
Search.SuggestionOption option = new Search.SuggestionOption();
option.setLimit(10);
Search.suggest('my query', 'mySObjectType', option);
```

