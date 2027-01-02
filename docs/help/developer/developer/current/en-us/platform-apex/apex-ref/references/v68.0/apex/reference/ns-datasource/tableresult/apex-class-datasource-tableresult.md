---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b02cb8a89b7d5cea57f38fc65bed2ec360fb26c8c86c6f568d6e2ac41cee2e2c
title: TableResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/tableresult/apex-class-datasource-tableresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-tableresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa85759834265105c003867a9ecb251c9a87db11273d20f978dfb6bfd7106eee
products:
  - Salesforce Platform
---

# TableResult Class

Contains the results of a search or query.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)





-   **[TableResult Properties](#tableresult-properties)**  

-   **[TableResult Methods](#tableresult-methods)**  


## TableResult Properties

The following are properties for `TableResult`.

-   **[errorMessage](#errormessage)**  


    errorMessage

-   **[queryMoreToken](#querymoretoken)**  


    Query token that’s used for server-driven paging to determine and fetch the subsequent batch of results. This token is passed back to the Apex data source on subsequent queries in the `queryMoreToken` property on the `QueryContext`.​

-   **[rows](#rows)**  


    Rows of data.

-   **[success](#success)**  


    Whether the search or query was successful.

-   **[tableName](#tablename)**  


    Name of the table that was queried.

-   **[totalSize](#totalsize)**  


    The total number of rows that meet the query criteria, even when the external system is requested to return a smaller batch size.


### errorMessage

errorMessage

#### Signature

`public String errorMessage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### queryMoreToken

Query token that’s used for server-driven paging to determine and fetch the subsequent batch of results. This token is passed back to the Apex data source on subsequent queries in the `queryMoreToken` property on the `QueryContext`.​

#### Signature

`public String queryMoreToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### rows

Rows of data.

#### Signature

`public List<Map<String,Object>> rows {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>>

### success

Whether the search or query was successful.

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### tableName

Name of the table that was queried.

#### Signature

`public String tableName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### totalSize

The total number of rows that meet the query criteria, even when the external system is requested to return a smaller batch size.

#### Signature

`public Integer totalSize {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## TableResult Methods

The following are methods for `TableResult`.

-   **[error(errorMessage)](#errorerrormessage)**  


    Returns failed search or query results with the provided error message.

-   **[get(success, errorMessage, tableName, rows, totalSize)](#getsuccess-errormessage-tablename-rows-totalsize)**  


    Returns a subset of data rows in a `TableResult` with the provided property values and the number of rows in the table.

-   **[get(success, errorMessage, tableName, rows)](#getsuccess-errormessage-tablename-rows)**  


    Returns a subset of data rows in a `TableResult` with the provided property values.

-   **[get(queryContext, rows)](#getquerycontext-rows)**  


    Returns the subset of data rows that meet the query criteria, and the number of rows in the table, in a `TableResult`.

-   **[get(tableSelection, rows)](#gettableselection-rows)**  


    Returns the subset of data rows that meet the query criteria, and the number of rows in the table, in a `TableResult`.


### error(errorMessage)

Returns failed search or query results with the provided error message.

#### Signature

`public static DataSource.TableResult error(String errorMessage)`



#### Parameters

-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) errorMessage


#### Return Value

Type: [DataSource.TableResult](#tableresult-class)

The returned `TableResult` has these property values.

|Property|Value|
|--------|-----|
|success|false|
|errorMessage|_errorMessage_|
|tableName|null|
|rows|null|
|rows.size()|0|

### get(success, errorMessage, tableName, rows, totalSize)

Returns a subset of data rows in a `TableResult` with the provided property values and the number of rows in the table.

#### Signature

`public static DataSource.TableResult get(Boolean success, String errorMessage, String tableName, List<Map<String,Object>> rows, Integer totalSize)`



#### Parameters

-   **_success_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Whether the search or query was successful.

-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) errorMessage

-   **_tableName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the table that was queried.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.

-   **_totalSize_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The total number of rows that meet the query criteria, even when the external system is requested to return a smaller batch size.


#### Return Value

Type: [DataSource.TableResult](#tableresult-class)

### get(success, errorMessage, tableName, rows)

Returns a subset of data rows in a `TableResult` with the provided property values.

#### Signature

`public static DataSource.TableResult get(Boolean success, String errorMessage, String tableName, List<Map<String,Object>> rows)`



#### Parameters

-   **_success_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    Whether the search or query was successful.

-   **_errorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) errorMessage

-   **_tableName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Name of the table that was queried.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [DataSource.TableResult](#tableresult-class)

### get(queryContext, rows)

Returns the subset of data rows that meet the query criteria, and the number of rows in the table, in a `TableResult`.

#### Signature

`public static DataSource.TableResult get(DataSource.QueryContext queryContext, List<Map<String,Object>> rows)`



#### Parameters

-   **_queryContext_**:

    Type: [DataSource.QueryContext](https://developer.salesforce.com/docs/platform/apex-ref/references/querycontext/apex-class-datasource-querycontext.md#querycontext-class)

    Represents

    the query to run against a data table.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [DataSource.TableResult](#tableresult-class)

### get(tableSelection, rows)

Returns the subset of data rows that meet the query criteria, and the number of rows in the table, in a `TableResult`.

#### Signature

`public static DataSource.TableResult get(DataSource.TableSelection tableSelection, List<Map<String,Object>> rows)`



#### Parameters

-   **_tableSelection_**:

    Type: [DataSource.TableSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#tableselection-class)

    Query details that represent

    the `FROM`, `ORDER BY`, `SELECT`, and `WHERE` clauses in a SOQL or SOSL query.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [DataSource.TableResult](#tableresult-class)

