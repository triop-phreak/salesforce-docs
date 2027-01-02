---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e23f16f977fdf4411407ab6128276bdeb828a370aa31be59e43617705a2a2ed
title: SearchFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/searchfilter/apex-class-id-verification-searchfilter.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-searchfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f513f45e3888d4171f90c93ef6840a7fdf12701e96922255044d66fc0c4609ae
products:
  - Health
---

# SearchFilter Class

Contains data filters that is applied in object-based search.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SearchFilter Constructors](#searchfilter-constructors)**

- **[SearchFilter Properties](#searchfilter-properties)**

## SearchFilter Constructors

The following are constructors for `SearchFilter`.

- **[SearchFilter(developerName, value)](#searchfilterdevelopername-value)**


    Creates an instance of the [`SearchFilter`](#searchfilter-class) class with the specified parameter values.

- **[SearchFilter()](#searchfilter)**


    Creates an instance of the [`SearchFilter`](#searchfilter-class) class.

### `SearchFilter(developerName, value)`

Creates an instance of the [`SearchFilter`](#searchfilter-class) class with the specified parameter values.

#### Signature

`public SearchFilter(String developerName, String value)`


#### Parameters

- _developerName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Specifies the developer name of the field that must be searched in object-based search.

- _value_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Specifies the value filter to be applied on the field to be searched in object-based search.

### `SearchFilter()`

Creates an instance of the [`SearchFilter`](#searchfilter-class) class.

#### Signature

`public SearchFilter()`


## SearchFilter Properties

The following are properties for `SearchFilter`.

- **[developerName](#developername)**


    Specifies the developer name of the field that must be searched in object-based search.

- **[isSetDeveloperName](#issetdevelopername)**


    Indicates whether the developer name of the field is used as a search filter.

- **[isSetValue](#issetvalue)**


    Indicates whether the value of a field is used as a search filter.

- **[value](#value)**


    Specifies the value filter to be applied on the field to be searched in object-based search.

### `developerName`

Specifies the developer name of the field that must be searched in object-based search.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `isSetDeveloperName`

Indicates whether the developer name of the field is used as a search filter.

#### Signature

`public Boolean isSetDeveloperName {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `isSetValue`

Indicates whether the value of a field is used as a search filter.

#### Signature

`public Boolean isSetValue {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `value`

Specifies the value filter to be applied on the field to be searched in object-based search.

#### Signature

`public String value {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
