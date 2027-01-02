---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b8f72cb8e2a2ba172926cdd6f2ee13c88c933bafaad27ab0ab588a85dfa780f
title: Column Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/column/apex-class-datasource-column.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-column.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d083fba89ce203a5e06165a83aec32ba7dda9199a11c960e4aa299ebb4bf3e8a
products:
  - Salesforce Platform
---

# Column Class

Describes a column on a `DataSource.Table`. This class extends the `DataSourceUtil` class and inherits its methods.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

A list of column metadata is provided by the `DataSource.Connection` class when the `sync()` method is invoked. Each column can become a field on an external object.

The metadata is stored in Salesforce. Updating the Apex code to return new or updated values for the column metadata doesn’t automatically update the stored metadata in Salesforce.



-   **[Column Properties](#column-properties)**  

-   **[Column Methods](#column-methods)**  


## Column Properties

The following are properties for `Column`.

-   **[decimalPlaces](#decimalplaces)**  


    If the data type is numeric, the number of decimal places to the right of the decimal point.

-   **[description](#description)**  


    Description of what the column represents.

-   **[filterable](#filterable)**  


    Whether a result set can be filtered based on the values of the column.

-   **[isPicklistAlphabeticallySorted](#ispicklistalphabeticallysorted)**  


    Returns `true` if the picklist is sorted alphabetically, `false` otherwise.

-   **[isPicklistRestricted](#ispicklistrestricted)**  


    Returns `true` if the picklist is restricted, `false` otherwise.

-   **[label](#label)**  


    User-friendly name for the column that appears in the Salesforce user interface.

-   **[length](#length)**  


    If the column is a string data type, the number of characters in the column. If the column is a numeric data type, the total number of digits on both sides of the decimal point, but excluding the decimal point.

-   **[name](#name)**  


    Name of the column in the external system.

-   **[picklistValues](#picklistvalues)**  


    If the data type is a picklist, the picklist values.

-   **[referenceTargetField](#referencetargetfield)**  


    API name of the custom field on the parent object whose values are compared against this column’s values. Matching values identify related records in an indirect lookup relationship. Applies only when the column’s data type is `INDIRECT_LOOKUP_TYPE`. For other data types, this value is ignored.

-   **[referenceTo](#referenceto)**  


    API name of the parent object in the relationship that’s represented by this column. Applies only when the column’s data type is `LOOKUP_TYPE`, `EXTERNAL_LOOKUP_TYPE`, or `INDIRECT_LOOKUP_TYPE`. For other data types, this value is ignored.

-   **[sortable](#sortable)**  


    Whether a result set can be sorted based on the values of the column via an `ORDER BY` clause.

-   **[type](#type)**  


    Data type of the column.


### decimalPlaces

If the data type is numeric, the number of decimal places to the right of the decimal point.

#### Signature

`public Integer decimalPlaces {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### description

Description of what the column represents.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### filterable

Whether a result set can be filtered based on the values of the column.

#### Signature

`public Boolean filterable {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `isPicklistAlphabeticallySorted`

Returns `true` if the picklist is sorted alphabetically, `false` otherwise.

#### Signature

`public Boolean isPicklistAlphabeticallySorted {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `isPicklistRestricted`

Returns `true` if the picklist is restricted, `false` otherwise.

#### Signature

`public Boolean isPicklistRestricted {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### label

User-friendly name for the column that appears in the Salesforce user interface.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### length

If the column is a string data type, the number of characters in the column. If the column is a numeric data type, the total number of digits on both sides of the decimal point, but excluding the decimal point.

#### Signature

`public Integer length {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### name

Name of the column in the external system.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `picklistValues`

If the data type is a picklist, the picklist values.

#### Signature

`public List<Map<String,String>> picklistValues {get; set;}`



#### Property Value

Type: List\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>>

### referenceTargetField

API name of the custom field on the parent object whose values are compared against this column’s values. Matching values identify related records in an indirect lookup relationship. Applies only when the column’s data type is `INDIRECT_LOOKUP_TYPE`. For other data types, this value is ignored.

#### Signature

`public String referenceTargetField {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### referenceTo

API name of the parent object in the relationship that’s represented by this column. Applies only when the column’s data type is `LOOKUP_TYPE`, `EXTERNAL_LOOKUP_TYPE`, or `INDIRECT_LOOKUP_TYPE`. For other data types, this value is ignored.

#### Signature

`public String referenceTo {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### sortable

Whether a result set can be sorted based on the values of the column via an `ORDER BY` clause.

#### Signature

`public Boolean sortable {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### type

Data type of the column.

#### Signature

`public DataSource.DataType type {get; set;}`



#### Property Value

Type: [DataSource.DataType](https://developer.salesforce.com/docs/platform/apex-ref/references/datatype/apex-enum-datasource-datatype.md)

## Column Methods

The following are methods for `Column`.

-   **[boolean(name)](#booleanname)**  


    Returns a new column of data type `BOOLEAN_TYPE`.

-   **[currency(name, length, decimalPlaces)](#currencyname-length-decimalplaces)**  


    Returns a new column of data type `CURRENCY_TYPE`.

-   **[date(name)](#datename)**  


    Returns a new column of data type `DATE_TYPE`.

-   **[datetime(name)](#datetimename)**  


    Returns a new column of data type `DATETIME_TYPE`.

-   **[email(name)](#emailname)**  


    Returns a new column of data type `EMAIL_TYPE`.

-   **[externalLookup(name, domain)](#externallookupname-domain)**  


    Returns a new column of data type `EXTERNAL_LOOKUP_TYPE`.

-   **[get(name, label, description, isSortable, isFilterable, type, length, decimalPlaces, referenceTo, referenceTargetField, picklistValuesObj, isPicklistAlphabeticallySorted, isPicklistRestricted)](#getname-label-description-issortable-isfilterable-type-length-decimalplaces-referenceto-referencetargetfield-picklistvaluesobj-ispicklistalphabeticallysorted-ispicklistrestricted)**  


    Returns a new column with the 13 specified `Column` property values.

-   **[get(name, label, description, isSortable, isFilterable, type, length, decimalPlaces, referenceTo, referenceTargetField)](#getname-label-description-issortable-isfilterable-type-length-decimalplaces-referenceto-referencetargetfield)**  


    Returns a new column with the ten specified `Column` property values.

-   **[get(name, label, description, isSortable, isFilterable, type, length, decimalPlaces)](#getname-label-description-issortable-isfilterable-type-length-decimalplaces)**  


    Returns a new column with the eight specified `Column` property values.

-   **[get(name, label, description, isSortable, isFilterable, type, length)](#getname-label-description-issortable-isfilterable-type-length)**  


    Returns a new column with the seven specified `Column` property values.

-   **[indirectLookup(name, domain, targetField)](#indirectlookupname-domain-targetfield)**  


    Returns a new column of data type `INDIRECT_LOOKUP_TYPE`.

-   **[integer(name, length)](#integername-length)**  


    Returns a new numeric column with no decimal places using the specified name and length.

-   **[lookup(name, domain)](#lookupname-domain)**  


    Returns a new column of data type `LOOKUP_TYPE`.

-   **[multipicklist(name, picklistValues, isPicklistAlphabeticallySorted, isPicklistRestricted)](#multipicklistname-picklistvalues-ispicklistalphabeticallysorted-ispicklistrestricted)**  


    Returns a new column of data type `PICKLIST_MULTISELECT_TYPE` with the specified name and picklist values. You can also specify whether the picklist is sorted alphabetically or if the picklist is restricted.

-   **[multipicklist(name, picklistValues)](#multipicklistname-picklistvalues)**  


    Returns a new column of data type `PICKLIST_MULTISELECT_TYPE` with the specified name and picklist values.

-   **[number(name, length, decimalPlaces)](#numbername-length-decimalplaces)**  


    Returns a new column of data type `NUMBER_TYPE`.

-   **[percent(name, length, decimalPlaces)](#percentname-length-decimalplaces)**  


    Returns a new column of data type `PERCENT_TYPE`.

-   **[phone(name)](#phonename)**  


    Returns a new column of data type `PHONE_TYPE`.

-   **[picklist(name, picklistValues, isPicklistAlphabeticallySorted, isPicklistRestricted)](#picklistname-picklistvalues-ispicklistalphabeticallysorted-ispicklistrestricted)**  


    Returns a new column of data type `PICKLIST_TYPE` with the specified name and picklist values. You can also specify whether the picklist is sorted alphabetically or if the picklist is restricted.

-   **[picklist(name, picklistValues)](#picklistname-picklistvalues)**  


    Returns a new column of data type `PICKLIST_TYPE` with the specified name and picklist values.

-   **[text(name, label, length)](#textname-label-length)**  


    Returns a new column of data type `STRING_SHORT_TYPE` or `STRING_LONG_TYPE`, with the specified name, label, and length.

-   **[text(name, length)](#textname-length)**  


    Returns a new column of data type `STRING_SHORT_TYPE` or `STRING_LONG_TYPE`, with the specified name and length.

-   **[text(name)](#textname)**  


    Returns a new column of data type `STRING_SHORT_TYPE` with the specified name and the length of 255 characters.

-   **[textarea(name)](#textareaname)**  


    Returns a new column of data type `STRING_LONG_TYPE` with the specified name and the length of 32,000 characters.

-   **[time(name)](#timename)**  


    Returns a new column of data type `Time` with the specified name.

-   **[url(name, length)](#urlname-length)**  


    Returns a new column of data type `URL_TYPE` with the specified name and length.

-   **[url(name)](#urlname)**  


    Returns a new column of data type `URL_TYPE` with the specified name and the length of 1,000 characters.


### boolean(name)

Returns a new column of data type `BOOLEAN_TYPE`.

#### Signature

`public static DataSource.Column boolean(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

### `currency(name, length, decimalPlaces)`

Returns a new column of data type `CURRENCY_TYPE`.

#### Signature

`public static DataSource.Column currency(String name, Integer length, Integer decimalPlaces)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of characters allowed in the column.

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of decimal places to the right of the decimal point.


#### Return Value

Type: [DataSource.Column](#column-class)

### `date(name)`

Returns a new column of data type `DATE_TYPE`.

#### Signature

`public static DataSource.Column date(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

### `datetime(name)`

Returns a new column of data type `DATETIME_TYPE`.

#### Signature

`public static DataSource.Column datetime(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

### `email(name)`

Returns a new column of data type `EMAIL_TYPE`.

#### Signature

`public static DataSource.Column email(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

### externalLookup(name, domain)

Returns a new column of data type `EXTERNAL_LOOKUP_TYPE`.

#### Signature

`public static DataSource.Column externalLookup(String name, String domain)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_domain_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    API

    name of the parent object in the external lookup relationship.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.EXTERNAL_LOOKUP_TYPE|
|length|255|
|decimalPlaces|0|
|referenceTo|_domain_|
|referenceTargetField|null|

### `get(name, label, description, isSortable, isFilterable, type, length, decimalPlaces, referenceTo, referenceTargetField, picklistValuesObj, isPicklistAlphabeticallySorted, isPicklistRestricted)`

Returns a new column with the 13 specified `Column` property values.

#### Signature

`public static DataSource.Column get(String name, String label, String description, Boolean isSortable, Boolean isFilterable, DataSource.DataType type, Integer length, Integer decimalPlaces, String referenceTo, String referenceTargetField, Object picklistValuesObj, Boolean isPicklistAlphabeticallySorted, Boolean isPicklistRestricted)`



#### Parameters

See [Column Properties](#column-properties) for information about each parameter.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_isSortable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_isFilterable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_type_**:

    Type: [DataSource.DataType](https://developer.salesforce.com/docs/platform/apex-ref/references/datatype/apex-enum-datasource-datatype.md)

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

-   **_referenceTo_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_referenceTargetField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_picklistValuesObj_**:

    Type: Object

-   **_isPicklistAlphabeticallySorted_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_isPicklistRestricted_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [DataSource.Column](#column-class)

### get(name, label, description, isSortable, isFilterable, type, length, decimalPlaces, referenceTo, referenceTargetField)

Returns a new column with the ten specified `Column` property values.

#### Signature

`public static DataSource.Column get(String name, String label, String description, Boolean isSortable, Boolean isFilterable, DataSource.DataType type, Integer length, Integer decimalPlaces, String referenceTo, String referenceTargetField)`



#### Parameters

See [Column Properties](#column-properties) for information about each parameter.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_isSortable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_isFilterable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_type_**:

    Type: [DataSource.DataType](https://developer.salesforce.com/docs/platform/apex-ref/references/datatype/apex-enum-datasource-datatype.md)

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

-   **_referenceTo_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_referenceTargetField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [DataSource.Column](#column-class)

### get(name, label, description, isSortable, isFilterable, type, length, decimalPlaces)

Returns a new column with the eight specified `Column` property values.

#### Signature

`public static DataSource.Column get(String name, String label, String description, Boolean isSortable, Boolean isFilterable, DataSource.DataType type, Integer length, Integer decimalPlaces)`



#### Parameters

See [Column Properties](#column-properties) for information about each parameter.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_isSortable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_isFilterable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_type_**:

    Type: [DataSource.DataType](https://developer.salesforce.com/docs/platform/apex-ref/references/datatype/apex-enum-datasource-datatype.md)

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [DataSource.Column](#column-class)

### get(name, label, description, isSortable, isFilterable, type, length)

Returns a new column with the seven specified `Column` property values.

#### Signature

`public static DataSource.Column get(String name, String label, String description, Boolean isSortable, Boolean isFilterable, DataSource.DataType type, Integer length)`



#### Parameters

See [Column Properties](#column-properties) for information about each parameter.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_isSortable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_isFilterable_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

-   **_type_**:

    Type: [DataSource.DataType](https://developer.salesforce.com/docs/platform/apex-ref/references/datatype/apex-enum-datasource-datatype.md)

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [DataSource.Column](#column-class)

### indirectLookup(name, domain, targetField)

Returns a new column of data type `INDIRECT_LOOKUP_TYPE`.

#### Signature

`public static DataSource.Column indirectLookup(String name, String domain, String targetField)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_domain_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    API

    name of the parent object in the indirect lookup relationship.

-   **_targetField_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    API

    name of the custom field on the parent object whose values are compared against this column’s values. Matching values identify related records in an indirect lookup relationship.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.INDIRECT_LOOKUP_TYPE|
|length|255|
|decimalPlaces|0|
|referenceTo|_domain_|
|referenceTargetField|_targetField_|

### integer(name, length)

Returns a new numeric column with no decimal places using the specified name and length.

#### Signature

`public static DataSource.Column integer(String name, Integer length)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The column name.

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The column length.


#### Return Value

Type: [DataSource.Column](#column-class)

### lookup(name, domain)

Returns a new column of data type `LOOKUP_TYPE`.

#### Signature

`public static DataSource.Column lookup(String name, String domain)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_domain_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    API

    name of the parent object in the lookup relationship.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.LOOKUP_TYPE|
|length|255|
|decimalPlaces|0|
|referenceTo|_domain_|
|referenceTargetField|null|

### `multipicklist(name, picklistValues, isPicklistAlphabeticallySorted, isPicklistRestricted)`

Returns a new column of data type `PICKLIST_MULTISELECT_TYPE` with the specified name and picklist values. You can also specify whether the picklist is sorted alphabetically or if the picklist is restricted.

#### Signature

`public static DataSource.Column multipicklist(String name, List<Map<String,String>> picklistValues, Boolean isPicklistAlphabeticallySorted, Boolean isPicklistRestricted)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_picklistValues_**:

    Type: List\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>\>

-   **_isPicklistAlphabeticallySorted_**: Indicates whether the picklist is sorted alphabetically.
-   **_isPicklistRestricted_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether the picklist is restricted.


#### Return Value

Type: [DataSource.Column](#column-class)

### `multipicklist(name, picklistValues)`

Returns a new column of data type `PICKLIST_MULTISELECT_TYPE` with the specified name and picklist values.

#### Signature

`public static DataSource.Column multipicklist(String name, List<Map<String,String>> picklistValues)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_picklistValues_**:

    Type: List\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>\>

    List of picklist values.


#### Return Value

Type: [DataSource.Column](#column-class)

### number(name, length, decimalPlaces)

Returns a new column of data type `NUMBER_TYPE`.

#### Signature

`public static DataSource.Column number(String name, Integer length, Integer decimalPlaces)`



#### Parameters

See [Column Properties](#column-properties) for information about each parameter.

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.NUMBER_TYPE|
|length|_length_|
|decimalPlaces|_decimalPlaces_|

### `percent(name, length, decimalPlaces)`

Returns a new column of data type `PERCENT_TYPE`.

#### Signature

`public static DataSource.Column percent(String name, Integer length, Integer decimalPlaces)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of characters allowed in the column.

-   **_decimalPlaces_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of decimal places to the right of the decimal point.


#### Return Value

Type: [DataSource.Column](#column-class)

### `phone(name)`

Returns a new column of data type `PHONE_TYPE`.

#### Signature

`public static DataSource.Column phone(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

### `picklist(name, picklistValues, isPicklistAlphabeticallySorted, isPicklistRestricted)`

Returns a new column of data type `PICKLIST_TYPE` with the specified name and picklist values. You can also specify whether the picklist is sorted alphabetically or if the picklist is restricted.

#### Signature

`public static DataSource.Column picklist(String name, List<Map<String,String>> picklistValues, Boolean isPicklistAlphabeticallySorted, Boolean isPicklistRestricted)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_picklistValues_**:

    Type: List\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>\>

    List of picklist values.

-   **_isPicklistAlphabeticallySorted_**: Indicates whether the picklist is sorted alphabetically.
-   **_isPicklistRestricted_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Indicates whether the picklist is restricted.


#### Return Value

Type: [DataSource.Column](#column-class)

### `picklist(name, picklistValues)`

Returns a new column of data type `PICKLIST_TYPE` with the specified name and picklist values.

#### Signature

`public static DataSource.Column picklist(String name, List<Map<String,String>> picklistValues)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_picklistValues_**:

    Type: List\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>\>

    List of picklist values.


#### Return Value

Type: [DataSource.Column](#column-class)

### text(name, label, length)

Returns a new column of data type `STRING_SHORT_TYPE` or `STRING_LONG_TYPE`, with the specified name, label, and length.

#### Signature

`public static DataSource.Column text(String name, String label, Integer length)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_label_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    User-friendly name

    for the column that appears in the Salesforce user interface.

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of characters allowed in the column.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_label_|
|description|_label_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.STRING_SHORT_TYPE if _length_ is 255 or less<br/>DataSource.DataType.STRING_LONG_TYPE if _length_ is greater than 255|
|length|_length_|
|decimalPlaces|0|

### text(name, length)

Returns a new column of data type `STRING_SHORT_TYPE` or `STRING_LONG_TYPE`, with the specified name and length.

#### Signature

`public static DataSource.Column text(String name, Integer length)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of characters allowed in the column.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.STRING_SHORT_TYPE if _length_ is 255 or less<br/>DataSource.DataType.STRING_LONG_TYPE if _length_ is greater than 255|
|length|_length_|
|decimalPlaces|0|

### text(name)

Returns a new column of data type `STRING_SHORT_TYPE` with the specified name and the length of 255 characters.

#### Signature

`public static DataSource.Column text(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.STRING_SHORT_TYPE|
|length|255|
|decimalPlaces|0|

### textarea(name)

Returns a new column of data type `STRING_LONG_TYPE` with the specified name and the length of 32,000 characters.

#### Signature

`public static DataSource.Column textarea(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.STRING_LONG_TYPE|
|length|32000|
|decimalPlaces|0|

### `time(name)`

Returns a new column of data type `Time` with the specified name.

#### Signature

`public static DataSource.Column time(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

### url(name, length)

Returns a new column of data type `URL_TYPE` with the specified name and length.

#### Signature

`public static DataSource.Column url(String name, Integer length)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.

-   **_length_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Number of characters allowed in the column.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.URL_TYPE|
|length|_length_|
|decimalPlaces|0|

### url(name)

Returns a new column of data type `URL_TYPE` with the specified name and the length of 1,000 characters.

#### Signature

`public static DataSource.Column url(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column.


#### Return Value

Type: [DataSource.Column](#column-class)

The returned column has these property values.

|Property|Value|
|--------|-----|
|name|_name_|
|label|_name_|
|description|_name_|
|isSortable|true|
|isFilterable|true|
|type|DataSource.DataType.URL_TYPE|
|length|1000|
|decimalPlaces|0|

