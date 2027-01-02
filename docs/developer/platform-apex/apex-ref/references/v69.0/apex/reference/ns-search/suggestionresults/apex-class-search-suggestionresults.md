---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02289a0e46519b5f3f2107e14d47f963e3c5ddbc9d744ecaadf2151199c52527
title: SuggestionResults Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-search/suggestionresults/apex-class-search-suggestionresults.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-search-suggestionresults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ade6dc6a79042b60d55550ae767606caa565d0ff447137e68df667f768509dc
products:
  - Salesforce Platform
---

# SuggestionResults Class

Wraps the results returned by the `Search.suggest(​String, String, Search.SuggestionOption)` method.

## Namespace

[Search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-search.md#search-namespace)

## SuggestionResults Methods

The following are methods for `SuggestionResults`.

-   **[getSuggestionResults()](#getsuggestionresults)**  


    Returns a list of SuggestionResult objects from the response to a call to `Search.suggest(String, String, Search.SuggestionOption)`.

-   **[hasMoreResults()](#hasmoreresults)**  


    Indicates whether a call to `System.Search.suggest(String, String, Search.SuggestionOption)` has more results available than were returned.


### getSuggestionResults()

Returns a list of SuggestionResult objects from the response to a call to `Search.suggest(String, String, Search.SuggestionOption)`.

#### Signature

`public List<Search.SuggestionResult> getSuggestionResults()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[SuggestionResult](https://developer.salesforce.com/docs/platform/apex-ref/references/suggestionresult/apex-class-search-suggestionresult.md#suggestionresult-class)>

### hasMoreResults()

Indicates whether a call to `System.Search.suggest(String, String, Search.SuggestionOption)` has more results available than were returned.

#### Signature

`public Boolean hasMoreResults()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If a limit isn’t specified, 5 records are returned in calls to [`System.Search.suggest(String, String, Search.SuggestionOption)`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/search/apex-methods-system-search.md#suggestsearchquery-sobjecttype-suggestions). If there are more suggested records than the limit specified, a call to `hasMoreResults()` returns `true`.

