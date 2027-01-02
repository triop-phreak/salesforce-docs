---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43d7598cb43f52fcba7735e55433c459eb4d299a33163ee814ff8a44b8af06c9
title: VerificationProcessField Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/verificationprocessfield/apex-class-id-verification-verificationprocessfield.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-verificationprocessfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9166729150d728cdcca7999a6ae4353a91f6c497ad63122bdb9415aae12645a
products:
  - Health
---

# VerificationProcessField Class

Contains details of the fields used for both search and the verification process.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[VerificationProcessField Constructors](#verificationprocessfield-constructors)**

- **[VerificationProcessField Properties](#verificationprocessfield-properties)**

## VerificationProcessField Constructors

The following are constructors for `VerificationProcessField`.

- **[VerificationProcessField(developerName, dataSourceType, fieldType, label, fieldName, dataType, fieldValueFormula, isManualInput)](#verificationprocessfielddevelopername-datasourcetype-fieldtype-label-fieldname-datatype-fieldvalueformula-ismanualinput)**


    Creates an instance of the [`VerificationProcessField`](#verificationprocessfield-class) class with the specified parameter values.

- **[VerificationProcessField()](#verificationprocessfield)**


    Creates an instance of the [`VerificationProcessField`](#verificationprocessfield-class) class.

### `VerificationProcessField(developerName, dataSourceType, fieldType, label, fieldName, dataType, fieldValueFormula, isManualInput)`

Creates an instance of the [`VerificationProcessField`](#verificationprocessfield-class) class with the specified parameter values.

#### Signature

`public VerificationProcessField(String developerName, String dataSourceType, String fieldType, String label, String fieldName, String dataType, String fieldValueFormula, Boolean isManualInput)`


#### Parameters

- _developerName_

  - : Type: String

    Required. Specifies the developer name of the field.

- _dataSourceType_

  - : Type: String

    Required. Specifies the source type of the data.

- _fieldType_

  - : Type: String

    Required. Specifies the type of the field.

- _label_

  - : Type: String

    Specifies the label of the field. If you don’t specify a label, the field label from the object is used.

- _fieldName_

  - : Type: String

    Required. Specifies the name of the field that contains the verification data based on the selected field type.

- _dataType_

  - : Type: String

    Required. Specifies the data type of the field.

- _fieldValueFormula_

  - : Type: String

    Stores the formula to specify search filter that’s applied to the field value.

- _isManualInput_

  - : Type: Boolean

    Indicates whether the user can manually enter the identity verification details (`true`) or not (`false`). The default value is `false`.

### `VerificationProcessField()`

Creates an instance of the [`VerificationProcessField`](#verificationprocessfield-class) class.

#### Signature

`public VerificationProcessField()`


## VerificationProcessField Properties

The following are properties for `VerificationProcessField`.

- **[dataSourceType](#datasourcetype)**


    Specifies the source type of the data.

- **[dataType](#datatype)**


    Specifies the data type of the field.

- **[developerName](#developername)**


    Specifies the developer name of the field.

- **[fieldName](#fieldname)**


    Specifies the name of the field that contains the verification data based on the selected field type.

- **[fieldType](#fieldtype)**


    Specifies the type of the field.

- **[fieldValueFormula](#fieldvalueformula)**


    Stores the formula to specify search filter that’s applied to the field value.

- **[isManualInput](#ismanualinput)**


    Indicates whether the user can manually enter the identity verification details (`true`) or not (`false`). The default value is `false`.

- **[label](#label)**


    Specifies the label of the field.

### `dataSourceType`

Specifies the source type of the data.

Possible value is:

- `Salesforce`

#### Signature

`public String dataSourceType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `dataType`

Specifies the data type of the field.

#### Signature

`public String dataType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `developerName`

Specifies the developer name of the field.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `fieldName`

Specifies the name of the field that contains the verification data based on the selected field type.

#### Signature

`public String fieldName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `fieldType`

Specifies the type of the field.

#### Signature

`public String fieldType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `fieldValueFormula`

Stores the formula to specify search filter that’s applied to the field value.

#### Signature

`public String fieldValueFormula {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `isManualInput`

Indicates whether the user can manually enter the identity verification details (`true`) or not (`false`). The default value is `false`.

#### Signature

`public Boolean isManualInput {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `label`

Specifies the label of the field.

#### Signature

`public String label {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
