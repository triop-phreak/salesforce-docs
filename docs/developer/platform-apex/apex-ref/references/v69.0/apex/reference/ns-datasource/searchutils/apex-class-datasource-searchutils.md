---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4272a9d2a2307d287a2a1a62a9537d2658895ee2fdf451031f7a7398d83cf8c0
title: SearchUtils Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/searchutils/apex-class-datasource-searchutils.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-searchutils.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc43903ea85c0b553f84bba713eb6505e2e1312f74890857906d19869da4d2b5
products:
  - Salesforce Platform
---

# SearchUtils Class

Helper class for implementing search on a custom adapter for Salesforce Connect.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

We recommend that you develop your own search implementation that can search columns in addition to the designated name field.



-   **[SearchUtils Methods](#searchutils-methods)**  


## SearchUtils Methods

The following are methods for `SearchUtils`.

-   **[searchByName(searchDetails, connection)](#searchbynamesearchdetails-connection)**  


    Queries all the tables and returns each row whose designated name field contains the search phrase.


### searchByName(searchDetails, connection)

Queries all the tables and returns each row whose designated name field contains the search phrase.

#### Signature

`public static List<DataSource.TableResult> searchByName(DataSource.SearchContext searchDetails, DataSource.Connection connection)`



#### Parameters

-   **_searchDetails_**:

    Type: [DataSource.SearchContext](https://developer.salesforce.com/docs/platform/apex-ref/references/searchcontext/apex-class-datasource-searchcontext.md#searchcontext-class)

    The `SearchContext` class that specifies which data to search and what to search for.

-   **_connection_**:

    Type: [DataSource.Connection](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md#connection-class)

    The `DataSource.Connection` class that connects to the external system.


#### Return Value

Type: List\<[DataSource.TableResult](https://developer.salesforce.com/docs/platform/apex-ref/references/tableresult/apex-class-datasource-tableresult.md#tableresult-class)>

