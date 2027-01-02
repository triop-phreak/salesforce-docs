---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d932007be375e3b070910daa5348c1be84cfa1ecf1389f48a407049bd18724d7
title: SearchFilters Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/searchfilters/apex-class-id-verification-searchfilters.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-searchfilters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1837202b9ec870f46d8465e6eb528099dea0ebbfe4a80170934ca5ea7f1031eb
products:
  - Health
---

# SearchFilters Class

Contains a list of data filters to be applied for object-based search.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SearchFilters Constructors](#searchfilters-constructors)**

- **[SearchFilters Properties](#searchfilters-properties)**

## SearchFilters Constructors

The following are constructors for `SearchFilters`.

- **[SearchFilters(searchFilterList)](#searchfilterssearchfilterlist)**


    Creates an instance of the [`SearchFilters`](#searchfilters-class) class with the specified parameter value.

- **[SearchFilters()](#searchfilters)**


    Creates an instance of the [`SearchFilters`](#searchfilters-class) class.

### `SearchFilters(searchFilterList)`

Creates an instance of the [`SearchFilters`](#searchfilters-class) class with the specified parameter value.

#### Signature

`public SearchFilters(List<id_verification.SearchFilter> searchFilterList)`


#### Parameters

- _searchFilterList_

  - : Type: List\<[id_verification.SearchFilter](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/searchfilter/apex-class-id-verification-searchfilter.md#searchfilter-class)>

    Specifies the list of data filters that can be applied in object-based search.

### `SearchFilters()`

Creates an instance of the [`SearchFilters`](#searchfilters-class) class.

#### Signature

`public SearchFilters()`


## SearchFilters Properties

The following are properties for `SearchFilters`.

- **[isSetSearchFilterList](#issetsearchfilterlist)**


    Indicates whether a list of data filters is set in object-based search.

- **[searchFilterList](#searchfilterlist)**


    Specifies the list of data filters that can be applied in object-based search.

### `isSetSearchFilterList`

Indicates whether a list of data filters is set in object-based search.

#### Signature

`public Boolean isSetSearchFilterList {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `searchFilterList`

Specifies the list of data filters that can be applied in object-based search.

#### Signature

`public List<id_verification.SearchFilter> searchFilterList {get; set;}`


#### Property Value

Type: List\<[id_verification.SearchFilter](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/searchfilter/apex-class-id-verification-searchfilter.md#searchfilter-class)>
