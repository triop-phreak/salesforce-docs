---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0381bfad5f78eb3e95b8235db8f62e8d89bf3a552b7ed93b9e705c9cd20a0390
title: SearchResultHeader Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/searchresultheader/apex-class-id-verification-searchresultheader.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-searchresultheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf8c80a46ab504ae276137d0a62e8642bdcaa6b2a9c66a80213aea2c5c6ca806
products:
  - Health
---

# SearchResultHeader Class

Contains information about the search result header field list. This list represents the metadata information of the columns that are part of the search result.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SearchResultHeader Constructors](#searchresultheader-constructors)**

- **[SearchResultHeader Properties](#searchresultheader-properties)**

## SearchResultHeader Constructors

The following are constructors for `SearchResultHeader`.

- **[SearchResultHeader(developerName, dataType, displayLabel)](#searchresultheaderdevelopername-datatype-displaylabel)**


    Creates an instance of the [`SearchResultHeader`](#searchresultheader-class) class with the specified parameter values.

- **[SearchResultHeader()](#searchresultheader)**


    Creates an instance of the [`SearchResultHeader`](#searchresultheader-class) class.

### `SearchResultHeader(developerName, dataType, displayLabel)`

Creates an instance of the [`SearchResultHeader`](#searchresultheader-class) class with the specified parameter values.

#### Signature

`public SearchResultHeader(String developerName, String dataType, String displayLabel)`


#### Parameters

- _developerName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Represents the developer name of the field.

- _dataType_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Represents the data type of the header field.

- _displayLabel_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Represents the label of the field.

### `SearchResultHeader()`

Creates an instance of the [`SearchResultHeader`](#searchresultheader-class) class.

#### Signature

`public SearchResultHeader()`


## SearchResultHeader Properties

The following are properties for `SearchResultHeader`.

- **[dataType](#datatype)**


    Represents the data type of the header field.

- **[developerName](#developername)**


    Represents the developer name of the field.

- **[displayLabel](#displaylabel)**


    Represents the label of the field.

### `dataType`

Represents the data type of the header field.

#### Signature

`public String dataType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `developerName`

Represents the developer name of the field.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `displayLabel`

Represents the label of the field.

#### Signature

`public String displayLabel {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
