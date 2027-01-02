---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b4c9f5b728502f23e2881ee6e5c3cddef93f4b5c88266beb1f5d71c0f878dd6
title: ReadContext Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/readcontext/apex-class-datasource-readcontext.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-readcontext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6de639ef97efe4acc8521453b0ee474f7701f50b9c36c8cd1d496ada5f7c99b6
products:
  - Salesforce Platform
---

# ReadContext Class

Abstract base class for the `QueryContext` and `SearchContext` classes.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)





-   **[ReadContext Properties](#readcontext-properties)**  


## ReadContext Properties

The following are properties for `ReadContext`.

-   **[maxResults](#maxresults)**  


    Maximum number of rows that the query can return.

-   **[metadata](#metadata)**  


    Describes the external system’s tables to query.

-   **[offset](#offset)**  


    The starting row offset into the query’s result set. Used for client-driven paging.


### maxResults

Maximum number of rows that the query can return.

#### Signature

`public Integer maxResults {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### metadata

Describes the external system’s tables to query.

#### Signature

`public List<DataSource.Table> metadata {get; set;}`



#### Property Value

Type: List\<[DataSource.Table](https://developer.salesforce.com/docs/platform/apex-ref/references/table/apex-class-datasource-table.md#table-class)>

### offset

The starting row offset into the query’s result set. Used for client-driven paging.

#### Signature

`public Integer offset {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

