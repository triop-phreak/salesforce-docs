---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3e552f02a6b423a672d454a27baa63c8edc54ac2c8206a380f5acdba2a62b4f
title: ReportTypeColumn Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reporttypecolumn/apex-class-reports-reporttypecolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reporttypecolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37d0ff7e4726c74006bfe2b1ec897e1722c4c0ddfc8f318288562b9a412b2156
products:
  - Salesforce Platform
---

# ReportTypeColumn Class

Contains detailed report type metadata about a field, including data type, display name, and filter values.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportTypeColumn Methods

The following are methods for `ReportTypeColumn`. All are instance methods.

-   **[getDataType()](#getdatatype)**  


    Returns the data type of the field.

-   **[getFilterValues()](#getfiltervalues)**  


    If the field data type is picklist, multi-select picklist, boolean, or checkbox, returns all filter values for a field. For example, checkbox fields always have a value of `true` or `false`. For fields of other data types, the filter value is an empty array, because their values can’t be determined.

-   **[getFilterable()](#getfilterable)**  


    If the field is of a type that can’t be filtered, returns `False`. For example, fields of the type `Encrypted Text` can’t be filtered.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of the field.

-   **[getName()](#getname)**  


    Returns the unique API name of the field.


### getDataType()

Returns the data type of the field.

#### Syntax

`public Reports.ColumnDataType getDataType()`



#### Return Value

Type: [Reports.ColumnDataType](https://developer.salesforce.com/docs/platform/apex-ref/references/columndatatype/apex-enum-reports-columndatatype.md)

### getFilterValues()

If the field data type is picklist, multi-select picklist, boolean, or checkbox, returns all filter values for a field. For example, checkbox fields always have a value of `true` or `false`. For fields of other data types, the filter value is an empty array, because their values can’t be determined.

#### Syntax

`public LIST<Reports.FilterValue> getFilterValues()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.FilterValue](https://developer.salesforce.com/docs/platform/apex-ref/references/filtervalue/apex-class-reports-filtervalue.md#filtervalue-class)>

### getFilterable()

If the field is of a type that can’t be filtered, returns `False`. For example, fields of the type `Encrypted Text` can’t be filtered.

#### Syntax

`public Boolean getFilterable()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getLabel()

Returns the localized display name of the field.

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

Returns the unique API name of the field.

#### Syntax

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

