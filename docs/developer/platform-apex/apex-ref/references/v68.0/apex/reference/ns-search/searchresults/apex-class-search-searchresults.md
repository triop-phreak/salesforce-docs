---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76b257adf11202309ba3ef168f9e9a0d11d950343a8ed5e6fb5fd6de5bf855f3
title: SearchResults Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-search/searchresults/apex-class-search-searchresults.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-search-searchresults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04df44ce9a9626a76f25db5a0edd35a09afc2474cfd0587073b2d7b3843daba5
products:
  - Salesforce Platform
---

# SearchResults Class

Wraps the results returned by the `Search.find(String​)` method.

## Namespace

[Search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-search.md#search-namespace)

## SearchResults Methods

The following are methods for `SearchResults`.

-   **[get(sObjectType)](#getsobjecttype)**  


    Returns a list of `Search.SearchResult` objects that contain an sObject of the specified type.


### get(sObjectType)

Returns a list of `Search.SearchResult` objects that contain an sObject of the specified type.

#### Signature

`public List<Search.SearchResult> get(String sObjectType)`



#### Parameters

-   **_sObjectType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of an sObject in the dynamic SOSL query passed to the `Search.find(String)` method.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Search.SearchResult](https://developer.salesforce.com/docs/platform/apex-ref/references/searchresult/apex-class-search-searchresult.md#searchresult-class)>

#### Usage

SOSL queries passed to the `Search.find(String)` method can return results for multiple objects. For example, the query `Search.find('FIND \'map\' IN ALL FIELDS RETURNING Account, Contact, Opportunity')` includes results for 3 objects. You can call `get(string)` to retrieve search results for 1 object at a time. For example, to get results for the Account object, call `Search.SearchResults.get('Account')`.

**See Also**  


-   [find(searchQuery)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/search/apex-methods-system-search.md#findsearchquery)
-   [SearchResult Methods](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/searchresult/apex-class-search-searchresult.md#searchresult-methods)
-   [*Apex Developer Guide*: Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html)

