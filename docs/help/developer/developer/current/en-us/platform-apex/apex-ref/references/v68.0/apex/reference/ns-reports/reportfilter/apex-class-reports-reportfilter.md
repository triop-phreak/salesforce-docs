---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9efeb61f45f7ec53798e3a475923d5d99a934e3b6f40024eb98d5411efa4fd9
title: ReportFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportfilter/apex-class-reports-reportfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43083daeb8329526351f027383b1cc465db3d2f00b34fc168113824072cc4282
products:
  - Salesforce Platform
---

# ReportFilter Class

Contains information about a report filter, including column, operator, and value.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[ReportFilter Constructors](#reportfilter-constructors)**  

-   **[ReportFilter Methods](#reportfilter-methods)**  


## ReportFilter Constructors

The following are constructors for `ReportFilter`.

-   **[ReportFilter()](#reportfilter)**  


    Creates a new instance of the `Reports.ReportFilter` class. You can then set values by using the “set” methods.

-   **[ReportFilter(column, operator, value)](#reportfiltercolumn-operator-value)**  


    Creates a new instance of the `Reports.ReportFilter` class by using the specified parameters.

-   **[ReportFilter(column, operator, value, filterType)](#reportfiltercolumn-operator-value-filtertype)**  


    Creates a new instance of the `Reports.ReportFilter` class by using the specified parameters.

-   **[ReportFilter(column, operator, value, filterType, entityName)](#reportfiltercolumn-operator-value-filtertype-entityname)**  


    Creates a new instance of the `Reports.ReportFilter` class by using the specified parameters.


### ReportFilter()

Creates a new instance of the `Reports.ReportFilter` class. You can then set values by using the “set” methods.

#### Signature

`public ReportFilter()`



### ReportFilter(column, operator, value)

Creates a new instance of the `Reports.ReportFilter` class by using the specified parameters.

#### Signature

`public ReportFilter(String column, String operator, String value)`



#### Parameters

-   **_column_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_operator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


### ReportFilter(column, operator, value, filterType)

Creates a new instance of the `Reports.ReportFilter` class by using the specified parameters.

#### Syntax

`public ReportFilterType(String column, String operator, String value, Reports.ReportFilterType filterType)`



#### Parameters

-   **_column_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_operator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_filterType_**:

    Type: [ReportFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-reports-filtertype.md)


### `ReportFilter(column, operator, value, filterType, entityName)`

Creates a new instance of the `Reports.ReportFilter` class by using the specified parameters.

#### Syntax

`public ReportFilterType(String column, String operator, String value, Reports.ReportFilterType filterType, String entityName)`



#### Parameters

-   **_column_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_operator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

-   **_filterType_**:

    Type: [ReportFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-reports-filtertype.md)

-   **_entityName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


## ReportFilter Methods

The following are methods for `ReportFilter`. All are instance methods.

-   **[getColumn()](#getcolumn)**  


    Returns the unique API name for the field that’s being filtered.

-   **[getEntityName()](#getentityname)**  


    Returns the entity name used in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.

-   **[getFilterType()](#getfiltertype)**  


    Returns the type of report filter.

-   **[getOperator()](#getoperator)**  


    Returns the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.

-   **[getValue()](#getvalue)**  


    Returns the value that the field is being filtered by. For example, the field `Age` can be filtered by a numeric value.

-   **[setColumn(column)](#setcolumncolumn)**  


    Sets the unique API name for the field that’s being filtered.

-   **[setEntityName(entityName)](#setentitynameentityname)**  


    Sets the entity name to use in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.

-   **[setFilterType()](#setfiltertype)**  


    Sets the type of report filter.

-   **[setOperator(operator)](#setoperatoroperator)**  


    Sets the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.

-   **[setValue(value)](#setvaluevalue)**  


    Sets the value by which a field can be filtered. For example, the field `Age` can be filtered by a numeric value.

-   **[toString(column)](#tostringcolumn)**  


    Returns a string representation of the filter.


### getColumn()

Returns the unique API name for the field that’s being filtered.

#### Syntax

`public String getColumn()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getEntityName()`

Returns the entity name used in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.

#### Syntax

`public String getEntityName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getFilterType()

Returns the type of report filter.

#### Syntax

`public String getFilterType()`



#### Return Value

Type: [ReportFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-reports-filtertype.md)

### getOperator()

Returns the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.

#### Syntax

`public String getOperator()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the value that the field is being filtered by. For example, the field `Age` can be filtered by a numeric value.

#### Syntax

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setColumn(column)

Sets the unique API name for the field that’s being filtered.

#### Syntax

`public Void setColumn(String column)`



#### Parameters

-   **_column_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### `setEntityName(entityName)`

Sets the entity name to use in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.

#### Syntax

`public Void setEntityName(String entityName)`



#### Parameters

-   **_operator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setFilterType()

Sets the type of report filter.

#### Syntax

`public Void setFilterType(String column)`



#### Parameters

-   **_column_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setOperator(operator)

Sets the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.

#### Syntax

`public Void setOperator(String operator)`



#### Parameters

-   **_operator_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setValue(value)

Sets the value by which a field can be filtered. For example, the field `Age` can be filtered by a numeric value.

#### Syntax

`public Void setValue(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### toString(column)

Returns a string representation of the filter.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

