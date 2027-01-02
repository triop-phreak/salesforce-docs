---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13227fab7da3955be67cf29962d81d05f15396ae56dd079f331112641801ff47
title: Order Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/order/apex-class-datasource-order.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 658ed85a78b639c4ac20674b2d75b956e8c4600f08a84d97c8e01401fabfe30d
products:
  - Salesforce Platform
---

# Order Class

Contains details about how to sort the rows in the result set. Equivalent to an `ORDER BY` statement in a SOQL query.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

Used in the [`order`](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#order) property on the [`DataSource.TableSelection`](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#tableselection-class) class.



-   **[Order Properties](#order-properties)**  

-   **[Order Methods](#order-methods)**  


## Order Properties

The following are properties for `Order`.

-   **[columnName](#columnname)**  


    Name of the column whose values are used to sort the rows in the result set.

-   **[direction](#direction)**  


    Direction for sorting rows based on column values.

-   **[tableName](#tablename)**  


    Name of the table whose column values are used to sort the rows in the result set.


### columnName

Name of the column whose values are used to sort the rows in the result set.

#### Signature

`public String columnName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### direction

Direction for sorting rows based on column values.

#### Signature

`public DataSource.OrderDirection direction {get; set;}`



#### Property Value

Type: [DataSource.OrderDirection](https://developer.salesforce.com/docs/platform/apex-ref/references/orderdirection/apex-enum-datasource-orderdirection.md)

### tableName

Name of the table whose column values are used to sort the rows in the result set.

#### Signature

`public String tableName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## Order Methods

The following are methods for `Order`.

-   **[get(tableName, columnName, direction)](#gettablename-columnname-direction)**  


    Creates an instance of the [DataSource.Order](#order-class) class.


### get(tableName, columnName, direction)

Creates an instance of the [DataSource.Order](#order-class) class.

#### Signature

`public static DataSource.Order get(String tableName, String columnName, DataSource.OrderDirection direction)`



#### Parameters

-   **_tableName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the table whose column values are used to sort the rows in the result set.

-   **_columnName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the column whose values are used to sort the rows in the result set.

-   **_direction_**:

    Type: [DataSource.OrderDirection](https://developer.salesforce.com/docs/platform/apex-ref/references/orderdirection/apex-enum-datasource-orderdirection.md)

    Direction

    for sorting rows based on column values.


#### Return Value

Type: [DataSource.Order](#order-class)

