---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 052036071fb0918786b6071c3b407beaa262931eaaa6c5387ec8fa5298e55255
title: SearchResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-search/searchresult/apex-class-search-searchresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-search-searchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbec0e04e6a5199fd1f8d099484f9dc035489d3022b449ab5694e419bba341ae
products:
  - Salesforce Platform
---

# SearchResult Class

A wrapper object that contains an sObject and search metadata.

## Namespace

[Search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-search.md#search-namespace)

## SearchResult Methods

The following are methods for `SearchResult`.

-   **[getSObject()](#getsobject)**  


    Returns an sObject from a SearchResult object.

-   **[getSnippet(fieldName)](#getsnippetfieldname)**  


    Returns a snippet from a Case, Feed, or Knowledge Article SearchResult object based on the specified field name.

-   **[getSnippet()](#getsnippet)**  


    Returns a snippet from a SearchResult object based on the default field.


### getSObject()

Returns an sObject from a SearchResult object.

#### Signature

`public SObject getSObject()`



#### Return Value

Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)

**See Also**  


-   [find(searchQuery)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/search/apex-methods-system-search.md#findsearchquery)
-   [*Apex Developer Guide*: Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html)

### getSnippet(fieldName)

Returns a snippet from a Case, Feed, or Knowledge Article SearchResult object based on the specified field name.

#### Signature

`public String getSnippet(String fieldName)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The field name to use for creating the snippet. Valid values: `Case.Casenumber`, `FeedPost.Title`, `KnowledgeArticleVersion.Title`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

**See Also**  


-   [find(searchQuery)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/search/apex-methods-system-search.md#findsearchquery)
-   [*Apex Developer Guide*: Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html)

### getSnippet()

Returns a snippet from a SearchResult object based on the default field.

#### Signature

`public String getSnippet()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

**See Also**  


-   [find(searchQuery)](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/search/apex-methods-system-search.md#findsearchquery)
-   [*Apex Developer Guide*: Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html)

