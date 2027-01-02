---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69861edcdb5d5225e9475be7f6402a1aebc925396ef0da35154ed78d5d035d43
title: SearchResultRow Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/searchresultrow/apex-class-id-verification-searchresultrow.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-searchresultrow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc7bb96306457057795c5ecb28fb73ea918f466fac1afe9f6c75d983c2a496e3
products:
  - Health
---

# SearchResultRow Class

Contains information about the search result row field list. This list represents the column values for a specific row that are part of the search result.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SearchResultRow Constructors](#searchresultrow-constructors)**

- **[SearchResultRow Properties](#searchresultrow-properties)**

## SearchResultRow Constructors

The following are constructors for `SearchResultRow`.

- **[SearchResultRow(searchResultFieldValues)](#searchresultrowsearchresultfieldvalues)**


    Creates an instance of the [`SearchResultRow`](#searchresultrow-class) class with the specified parameter values.

- **[SearchResultRow()](#searchresultrow)**


    Creates an instance of the [`SearchResultRow`](#searchresultrow-class) class.

### `SearchResultRow(searchResultFieldValues)`

Creates an instance of the [`SearchResultRow`](#searchresultrow-class) class with the specified parameter values.

#### Signature

`public SearchResultRow(List<id_verification.FieldValue> searchResultFieldValues)`


#### Parameters

- _searchResultFieldValues_

  - : Type: List\<[id_verification.FieldValue](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/fieldvalue/apex-class-id-verification-fieldvalue.md#fieldvalue-class)>

    A list of object record fields on which the data has been verified.

### `SearchResultRow()`

Creates an instance of the [`SearchResultRow`](#searchresultrow-class) class.

#### Signature

`public SearchResultRow()`


## SearchResultRow Properties

The following are properties for `SearchResultRow`.

- **[searchResultFieldValues](#searchresultfieldvalues)**


    A list of object record fields on which the data has been verified.

### `searchResultFieldValues`

A list of object record fields on which the data has been verified.

#### Signature

`public List<id_verification.FieldValue> searchResultFieldValues {get; set;}`


#### Property Value

Type: List\<[id_verification.FieldValue](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/fieldvalue/apex-class-id-verification-fieldvalue.md#fieldvalue-class)>
