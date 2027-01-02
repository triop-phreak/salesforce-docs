---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1842313dd828d18d4727d6307de1a4131691f8c2e777992f4a2296d9e8e380ac
title: SearchContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/searchcontext/apex-class-datasource-searchcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-searchcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a4ba935f1df236360593faca8c013bfddcf82082f9ef1fde9968128512f180d
products:
  - Salesforce Platform
---

# SearchContext Class

An instance of `SearchContext` is provided to the [search](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md#searchsearchcontext) method on your [`DataSource.Connection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md#connection-class) class. The instance corresponds to a search or SOSL request.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)





-   **[SearchContext Constructors](#searchcontext-constructors)**  

-   **[SearchContext Properties](#searchcontext-properties)**  


## SearchContext Constructors

The following are constructors for `SearchContext`.

-   **[SearchContext(metadata, offset, maxResults, tableSelections, searchPhrase)](#searchcontextmetadata-offset-maxresults-tableselections-searchphrase)**  


    Creates an instance of the [`SearchContext`](#searchcontext-class) class with the specified parameter values.

-   **[SearchContext()](#searchcontext)**  


    Creates an instance of the [`SearchContext`](#searchcontext-class) class.


### SearchContext(metadata, offset, maxResults, tableSelections, searchPhrase)

Creates an instance of the [`SearchContext`](#searchcontext-class) class with the specified parameter values.

#### Signature

`public SearchContext(List<DataSource.Table> metadata, Integer offset, Integer maxResults, List<DataSource.TableSelection> tableSelections, String searchPhrase)`



#### Parameters

-   **_metadata_**:

    Type: List\<[DataSource.Table](https://developer.salesforce.com/docs/platform/apex-ref/references/table/apex-class-datasource-table.md#table-class)\>

    List of table metadata that describes the external system’s tables to query.

-   **_offset_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Specifies the starting row offset into the query’s result set.

-   **_maxResults_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    Specifies the maximum number of rows to return in each batch.

-   **_tableSelections_**:

    Type: List\<[DataSource.TableSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#tableselection-class)\>

    List of queries and their details. The details represent the `FROM`, `ORDER BY`, `SELECT`, and `WHERE` clauses in each SOQL or SOSL query.

-   **_searchPhrase_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user-entered search string as a case-sensitive single phrase, with all non-alphanumeric characters removed.


### SearchContext()

Creates an instance of the [`SearchContext`](#searchcontext-class) class.

#### Signature

`public SearchContext()`



## SearchContext Properties

The following are properties for `SearchContext`.

-   **[searchPhrase](#searchphrase)**  


    The user-entered search string as a case-sensitive single phrase, with all non-alphanumeric characters removed.

-   **[tableSelections](#tableselections)**  


    List of queries and their details. The details represent the FROM, ORDER BY, SELECT, and WHERE clauses in each SOQL or SOSL query.


### searchPhrase

The user-entered search string as a case-sensitive single phrase, with all non-alphanumeric characters removed.

#### Signature

`public String searchPhrase {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### tableSelections

List of queries and their details. The details represent the FROM, ORDER BY, SELECT, and WHERE clauses in each SOQL or SOSL query.

#### Signature

`public List<DataSource.TableSelection> tableSelections {get; set;}`



#### Property Value

Type: List\<[DataSource.TableSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/tableselection/apex-class-datasource-tableselection.md#tableselection-class)>

