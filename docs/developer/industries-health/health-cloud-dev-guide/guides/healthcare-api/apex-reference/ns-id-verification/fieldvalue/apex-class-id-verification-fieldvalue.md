---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc6803996e40b359fa97fd7abc291168282de403cf025eda8e1e09cbd3cad10b
title: FieldValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/fieldvalue/apex-class-id-verification-fieldvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-fieldvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d588e02d1289b47f86388830a91ef1c684b03b415d0c26514784e32e6f38869
products:
  - Health
---

# FieldValue Class

Contains a key-value pair represented by the developer name and value of the field. The key-value pair is used for both search results and verification.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[FieldValue Constructors](#fieldvalue-constructors)**

- **[FieldValue Properties](#fieldvalue-properties)**

## FieldValue Constructors

The following are constructors for `FieldValue`.

- **[FieldValue(developerName, value)](#fieldvaluedevelopername-value)**


    Creates an instance of the [`FieldValue`](#fieldvalue-class) class with the specified parameter values.

- **[FieldValue()](#fieldvalue)**


    Creates an instance of the [`FieldValue`](#fieldvalue-class) class.

### `FieldValue(developerName, value)`

Creates an instance of the [`FieldValue`](#fieldvalue-class) class with the specified parameter values.

#### Signature

`public FieldValue(String developerName, String value)`


#### Parameters

- _developerName_

  - : Type: String

    The developer name of the field that is used for search results and verification.

- _value_

  - : Type: String

    The value of the field that is used for search results and verification.

### `FieldValue()`

Creates an instance of the [`FieldValue`](#fieldvalue-class) class.

#### Signature

`public FieldValue()`


## FieldValue Properties

The following are properties for `FieldValue`.

- **[developerName](#developername)**


    The developer name of the field that is used for search results and verification.

- **[value](#value)**


    The value of the field that is used for search results and verification.

### `developerName`

The developer name of the field that is used for search results and verification.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `value`

The value of the field that is used for search results and verification.

#### Signature

`public String value {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
