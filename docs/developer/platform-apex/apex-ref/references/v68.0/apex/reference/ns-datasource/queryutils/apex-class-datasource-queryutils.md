---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19a884dfdbf34500966cd91fd84a16220e0469ca9398984d19453ea9a6a900c4
title: QueryUtils Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/queryutils/apex-class-datasource-queryutils.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-queryutils.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d84240984fcd426621bd361cf0853f986b118fcf8a1cdc5c24ca460173a9052a
products:
  - Salesforce Platform
---

# QueryUtils Class

Contains helper methods to locally filter, sort, and apply limit and offset clauses to data rows. This helper class is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

The `DataSource.QueryUtils` class and its helper methods can process query results locally within your Salesforce org. This class is provided for your convenience to simplify the development of your Salesforce Connect custom adapter for initial tests. However, the `DataSource.QueryUtils` class and its methods aren’t supported for use in production environments that use callouts to retrieve data from external systems. Complete the filtering and sorting on the external system before sending the query results to Salesforce. When possible, use server-driven paging or another technique to have the external system determine the appropriate data subsets according to the limit and offset clauses in the query.



-   **[QueryUtils Methods](#queryutils-methods)**  


## QueryUtils Methods

The following are methods for `QueryUtils`.

-   **[applyLimitAndOffset(queryContext, rows)](#applylimitandoffsetquerycontext-rows)**  


    Returns a subset of data rows after locally applying limit and offset clauses from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

-   **[filter(queryContext, rows)](#filterquerycontext-rows)**  


    Returns a subset of data rows after locally ordering and applying filters from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

-   **[process(queryContext, rows)](#processquerycontext-rows)**  


    Returns data rows after locally filtering, sorting, ordering, and applying limit and offset clauses from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

-   **[sort(queryContext, rows)](#sortquerycontext-rows)**  


    Returns data rows after locally sorting and applying the order from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.


### applyLimitAndOffset(queryContext, rows)

Returns a subset of data rows after locally applying limit and offset clauses from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

#### Signature

`public static List<Map<String,Object>> applyLimitAndOffset(DataSource.QueryContext queryContext, List<Map<String,Object>> rows)`



#### Parameters

-   **_queryContext_**:

    Type: [DataSource.QueryContext](https://developer.salesforce.com/docs/platform/apex-ref/references/querycontext/apex-class-datasource-querycontext.md#querycontext-class)

    Represents

    the query to run against a data table.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>>

### filter(queryContext, rows)

Returns a subset of data rows after locally ordering and applying filters from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

#### Signature

`public static List<Map<String,object>> filter(DataSource.QueryContext queryContext, List<Map<String,Object>> rows)`



#### Parameters

-   **_queryContext_**:

    Type: [DataSource.QueryContext](https://developer.salesforce.com/docs/platform/apex-ref/references/querycontext/apex-class-datasource-querycontext.md#querycontext-class) queryContext

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>>

### process(queryContext, rows)

Returns data rows after locally filtering, sorting, ordering, and applying limit and offset clauses from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

#### Signature

`public static List<Map<String,object>> process(DataSource.QueryContext queryContext, List<Map<String,Object>> rows)`



#### Parameters

-   **_queryContext_**:

    Type: [DataSource.QueryContext](https://developer.salesforce.com/docs/platform/apex-ref/references/querycontext/apex-class-datasource-querycontext.md#querycontext-class)

    Represents

    the query to run against a data table.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>>

### sort(queryContext, rows)

Returns data rows after locally sorting and applying the order from the query. This helper method is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

#### Signature

`public static List<Map<String,ject>> sort(DataSource.QueryContext queryContext, List<Map<String,object>> rows)`



#### Parameters

-   **_queryContext_**:

    Type: [DataSource.QueryContext](https://developer.salesforce.com/docs/platform/apex-ref/references/querycontext/apex-class-datasource-querycontext.md#querycontext-class)

    Represents

    the query to run against a data table.

-   **_rows_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object\>\> Rows of data.


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), Object>>

