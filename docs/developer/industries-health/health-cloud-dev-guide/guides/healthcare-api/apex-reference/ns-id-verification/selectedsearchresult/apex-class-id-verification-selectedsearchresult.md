---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d2ec7958ae7602c3a71f727d12312424e828213cc437a41a472954030da55a3
title: SelectedSearchResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/selectedsearchresult/apex-class-id-verification-selectedsearchresult.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-selectedsearchresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3e320e7d335e7932d29aed45b14bf0520aabb6f8b55fea0bac43f954c459407
products:
  - Health
---

# SelectedSearchResult Class

Contains the details of the record that has been selected for verification.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SelectedSearchResult Constructors](#selectedsearchresult-constructors)**

- **[SelectedSearchResult Properties](#selectedsearchresult-properties)**

## SelectedSearchResult Constructors

The following are constructors for `SelectedSearchResult`.

- **[SelectedSearchResult(selectedRecordId, objectName, selectedRecordObject)](#selectedsearchresultselectedrecordid-objectname-selectedrecordobject)**


    Creates an instance of the [`SelectedSearchResult`](#selectedsearchresult-class) class with the specified parameter values.

- **[SelectedSearchResult()](#selectedsearchresult)**


    Creates an instance of the [`SelectedSearchResult`](#selectedsearchresult-class) class.

### `SelectedSearchResult(selectedRecordId, objectName, selectedRecordObject)`

Creates an instance of the [`SelectedSearchResult`](#selectedsearchresult-class) class with the specified parameter values.

#### Signature

`public SelectedSearchResult(String selectedRecordId, String objectName, List<id_verification.FieldValue> selectedRecordObject)`


#### Parameters

- _selectedRecordId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Required. Specifies the object record ID on which the data is to be verified.

- _objectName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Required. Specifies the name of the object to be verified.

- _selectedRecordObject_

  - : Type: List\<[id_verification.FieldValue](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/fieldvalue/apex-class-id-verification-fieldvalue.md#fieldvalue-class)>

    Specifies the object record fields on which the data is to be verified.

### `SelectedSearchResult()`

Creates an instance of the [`SelectedSearchResult`](#selectedsearchresult-class) class.

#### Signature

`public SelectedSearchResult()`


## SelectedSearchResult Properties

The following are properties for `SelectedSearchResult`.

- **[objectName](#objectname)**


    Specifies the name of the object to be verified.

- **[selectedRecordId](#selectedrecordid)**


    Specifies the object record ID on which the data is to be verified.

- **[selectedRecordObject](#selectedrecordobject)**


    Specifies the object record fields on which the data is to be verified.

### `objectName`

Specifies the name of the object to be verified.

#### Signature

`public String objectName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `selectedRecordId`

Specifies the object record ID on which the data is to be verified.

#### Signature

`public String selectedRecordId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `selectedRecordObject`

Specifies the object record fields on which the data is to be verified.

#### Signature

`public List<id_verification.FieldValue> selectedRecordObject {get; set;}`


#### Property Value

Type: List\<[id_verification.FieldValue](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/fieldvalue/apex-class-id-verification-fieldvalue.md#fieldvalue-class)>
