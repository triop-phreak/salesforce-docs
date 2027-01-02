---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5096fcb56bbfd8e7fb85c8498dba08faf31f9486d26c36237129a3c89af5d86c
title: QueryContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/querycontext/apex-class-datasource-querycontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-querycontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc2f57ae80e39de257670fe19738cf2edecf68b3c677bb1b1e191d04f2932989
products:
  - Salesforce Platform
---

# QueryContext Class

An instance of `QueryContext` is provided to the [`query`](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md#queryquerycontext) method on your [`DataSource.Connection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md#connection-class) class. The instance corresponds to a SOQL request.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)





-   **[QueryContext Properties](#querycontext-properties)**  

-   **[QueryContext Methods](#querycontext-methods)**  


## QueryContext Properties

The following are properties for `QueryContext`.

-   **[queryMoreToken](#querymoretoken)**  


    Query token that’s used for server-driven paging to determine and fetch the subsequent batch of results.

-   **[tableSelection](#tableselection)**  


    Query details that represent the `FROM`, `ORDER BY`, `SELECT`, and `WHERE` clauses in a SOQL or SOSL query.


### queryMoreToken

Query token that’s used for server-driven paging to determine and fetch the subsequent batch of results.

#### Signature

`public String queryMoreToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### tableSelection

Query details that represent the `FROM`, `ORDER BY`, `SELECT`, and `WHERE` clauses in a SOQL or SOSL query.

#### Signature

`public DataSource.TableSelection tableSelection {get; set;}`



#### Property Value

Type: [DataSource.TableSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#tableselection-class)

## QueryContext Methods

The following are methods for `QueryContext`.

-   **[get(metadata, offset, maxResults, tableSelection)](#getmetadata-offset-maxresults-tableselection)**  


    Creates an instance of the [`QueryContext`](#querycontext-class) class.


### get(metadata, offset, maxResults, tableSelection)

Creates an instance of the [`QueryContext`](#querycontext-class) class.

#### Signature

`public static DataSource.QueryContext get(List<DataSource.Table> metadata, Integer offset, Integer maxResults, DataSource.TableSelection tableSelection)`



#### Parameters

-   **_metadata_**:

    Type: List\<[DataSource.Table](https://developer.salesforce.com/docs/platform/apex-ref/references/table/apex-class-datasource-table.md#table-class)\>

    List of table metadata that describes the external system’s tables to query.

-   **_offset_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Used

    for client-driven paging. Specifies the starting row offset into the query’s result set.

-   **_maxResults_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Used

    for client-driven paging. Specifies the maximum number of rows to return in each batch.

-   **_tableSelection_**:

    Type: [DataSource.TableSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#tableselection-class)

    Query details that represent

    the `FROM`, `ORDER BY`, `SELECT`, and `WHERE` clauses in a SOQL or SOSL query.


#### Return Value

Type: [`DataSource.QueryContext`](#querycontext-class)

