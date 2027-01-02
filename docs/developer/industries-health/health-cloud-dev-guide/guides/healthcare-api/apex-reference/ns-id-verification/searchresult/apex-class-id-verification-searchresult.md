---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2704db9c03d26a23957a10fc59f134da6e7031e56dc7ea06616d2021d002740
title: SearchResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/searchresult/apex-class-id-verification-searchresult.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-searchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30eee8f9627c4ae41d12efc5423a87d6bb822154051912fe8cf258b8ce70fdd9
products:
  - Health
---

# SearchResult Class

Contains the contract of search results in tabular format for either the object-based or text-based search.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SearchResult Constructors](#searchresult-constructors)**

- **[SearchResult Properties](#searchresult-properties)**

## SearchResult Constructors

The following are constructors for `SearchResult`.

- **[SearchResult(searchResultHeaders, searchResultRows)](#searchresultsearchresultheaders-searchresultrows)**


    Creates an instance of the [`SearchResult`](#searchresult-class) class with the specified parameter values.

- **[SearchResult()](#searchresult)**


    Creates an instance of the [`SearchResult`](#searchresult-class) class.

### `SearchResult(searchResultHeaders, searchResultRows)`

Creates an instance of the [`SearchResult`](#searchresult-class) class with the specified parameter values.

#### Signature

`public SearchResult(List<id_verification.SearchResultHeader> searchResultHeaders, List<id_verification.SearchResultRow> searchResultRows)`


#### Parameters

- _searchResultHeaders_

  - : Type: List\<[id_verification.SearchResultHeader](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/searchresultheader/apex-class-id-verification-searchresultheader.md#searchresultheader-class)>

    Represents the search result header field list that contains the metadata information of the columns that are part of the search result.

- _searchResultRows_

  - : Type: List\<[id_verification.SearchResultRow](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/searchresultrow/apex-class-id-verification-searchresultrow.md#searchresultrow-class)>

    Represents the search result row field list that contains the column values for a specific row.

### `SearchResult()`

Creates an instance of the [`SearchResult`](#searchresult-class) class.

#### Signature

`public SearchResult()`


## SearchResult Properties

The following are properties for `SearchResult`.

- **[searchResultHeaders](#searchresultheaders)**


    Represents the search result header field list that contains the metadata information of the columns that are part of the search result.

- **[searchResultRows](#searchresultrows)**


    Represents the search result row field list that contains the column values for a specific row.

### `searchResultHeaders`

Represents the search result header field list that contains the metadata information of the columns that are part of the search result.

#### Signature

`public List<id_verification.SearchResultHeader> searchResultHeaders {get; set;}`


#### Property Value

Type: List\<[id_verification.SearchResultHeader](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/searchresultheader/apex-class-id-verification-searchresultheader.md#searchresultheader-class)>

### `searchResultRows`

Represents the search result row field list that contains the column values for a specific row.

#### Signature

`public List<id_verification.SearchResultRow> searchResultRows {get; set;}`


#### Property Value

Type: List\<[id_verification.SearchResultRow](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/searchresultrow/apex-class-id-verification-searchresultrow.md#searchresultrow-class)>
