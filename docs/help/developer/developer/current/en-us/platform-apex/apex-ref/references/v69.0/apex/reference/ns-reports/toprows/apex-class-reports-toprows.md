---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c63b8550b1f494be7c8df4127375ffb4c2e27f3049187e4a03cb1a801120420d
title: TopRows Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/toprows/apex-class-reports-toprows.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-toprows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55d4faf8454f71b5784253c0ecc94d3ea8d2fa4e10d77c8eae84a4f5612d9a04
products:
  - Salesforce Platform
---

# TopRows Class

Contains methods and constructors for working with information about a row limit filter.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[TopRows Constructors](#toprows-constructors)**  

-   **[TopRows Methods](#toprows-methods)**  


## TopRows Constructors

The following are constructors for `TopRows`.

-   **[TopRows(rowLimit, direction)](#toprowsrowlimit-direction)**  


    Creates an instance of the `Reports.TopRows` class using the specified parameters.

-   **[TopRows()](#toprows)**  


    Creates an instance of the `Reports.TopRows` class. You can then set values by using the class’s `set` methods.


### TopRows(rowLimit, direction)

Creates an instance of the `Reports.TopRows` class using the specified parameters.

#### Signature

`public TopRows(Integer rowLimit, Reports.ColumnSortOrder direction)`



#### Parameters

-   **_rowLimit_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The number of rows returned in the report.

-   **_direction_**:

    Type: [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md#columnsortorder-enum)

    The sort order of the report rows.


### TopRows()

Creates an instance of the `Reports.TopRows` class. You can then set values by using the class’s `set` methods.

#### Signature

`public TopRows()`



## TopRows Methods

The following are methods for `TopRows`.

-   **[getDirection()](#getdirection)**  


    Returns the sort order of the report rows.

-   **[getRowLimit()](#getrowlimit)**  


    Returns the maximum number of rows shown in the report.

-   **[setDirection(value)](#setdirectionvalue)**  


    Sets the sort order of the report’s rows.

-   **[setDirection(direction)](#setdirectiondirection)**  


    Sets the sort order of the report’s rows.

-   **[setRowLimit(rowLimit)](#setrowlimitrowlimit)**  


    Sets the maximum number of rows included in the report.

-   **[toString()](#tostring)**  


    Returns a string.


### getDirection()

Returns the sort order of the report rows.

#### Signature

`public Reports.ColumnSortOrder getDirection()`



#### Return Value

Type: [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md#columnsortorder-enum)

### getRowLimit()

Returns the maximum number of rows shown in the report.

#### Signature

`public Integer getRowLimit()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### setDirection(value)

Sets the sort order of the report’s rows.

#### Signature

`public void setDirection(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    For possible values, see [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md#columnsortorder-enum).


#### Return Value

Type: void

### setDirection(direction)

Sets the sort order of the report’s rows.

#### Signature

`public void setDirection(Reports.ColumnSortOrder direction)`



#### Parameters

-   **_direction_**:

    Type: [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md#columnsortorder-enum)


#### Return Value

Type: void

### setRowLimit(rowLimit)

Sets the maximum number of rows included in the report.

#### Signature

`public void setRowLimit(Integer rowLimit)`



#### Parameters

-   **_rowLimit_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: void

### toString()

Returns a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

