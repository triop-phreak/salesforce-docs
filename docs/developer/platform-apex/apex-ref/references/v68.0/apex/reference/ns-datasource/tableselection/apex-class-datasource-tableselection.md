---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae76e557c363286c3bb2f7f9ca476fb6c4b4b856504248c8803b1e6c97992c8b
title: TableSelection Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/tableselection/apex-class-datasource-tableselection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-tableselection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f1aeea7bed3b1b6e63a36514f0d7e044f966f85a9572d930ccb1b56ccf16d67
products:
  - Salesforce Platform
---

# TableSelection Class

Contains a breakdown of the SOQL or SOSL query. Its properties represent the FROM, ORDER BY, SELECT, and WHERE clauses in the query.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)





-   **[TableSelection Properties](#tableselection-properties)**  


## TableSelection Properties

The following are properties for `TableSelection`.

-   **[columnsSelected](#columnsselected)**  


    List of columns to query. Corresponds to the `SELECT` clause in a SOQL or SOSL query.

-   **[filter](#filter)**  


    Identifies the query filter, which can be a compound filter that has a list of subfilters. The filter corresponds to the `WHERE` clause in a SOQL or SOSL query.

-   **[order](#order)**  


    Identifies the order for sorting the query results. Corresponds to the `ORDER BY` clause in a SOQL or SOSL query.

-   **[tableSelected](#tableselected)**  


    Name of the table to query. Corresponds to the `FROM` clause in a SOQL or SOSL query.


### columnsSelected

List of columns to query. Corresponds to the `SELECT` clause in a SOQL or SOSL query.

#### Signature

`public List<DataSource.ColumnSelection> columnsSelected {get; set;}`



#### Property Value

Type: List\<[DataSource.ColumnSelection](https://developer.salesforce.com/docs/platform/apex-ref/references/columnselection/apex-class-datasource-columnselection.md#columnselection-class)>

### filter

Identifies the query filter, which can be a compound filter that has a list of subfilters. The filter corresponds to the `WHERE` clause in a SOQL or SOSL query.

#### Signature

`public DataSource.Filter filter {get; set;}`



#### Property Value

Type: [DataSource.Filter](https://developer.salesforce.com/docs/platform/apex-ref/references/filter/apex-class-datasource-filter.md#filter-class)

### order

Identifies the order for sorting the query results. Corresponds to the `ORDER BY` clause in a SOQL or SOSL query.

#### Signature

`public List<DataSource.Order> order {get; set;}`



#### Property Value

Type: List\<[DataSource.Order](https://developer.salesforce.com/docs/platform/apex-ref/references/order/apex-class-datasource-order.md#order-class)>

### tableSelected

Name of the table to query. Corresponds to the `FROM` clause in a SOQL or SOSL query.

#### Signature

`public String tableSelected {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

