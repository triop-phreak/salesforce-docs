---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9819eab433aa12fe6ea550a9e9f637e7c1dfc81a9d16c5bd607a0fdfe9a85d6a
title: ColumnSelection Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/columnselection/apex-class-datasource-columnselection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-columnselection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce42db7cb0f06566817b8104a48825a3c7839816e77eddc070daf87835883403
products:
  - Salesforce Platform
---

# ColumnSelection Class

Identifies the list of columns to return during a query or search.

## Namespace

[DataSource Namespace](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

This class is associated with the `SELECT` clause for a SOQL query, or the `RETURNING` clause for a SOSL query.



-   **[ColumnSelection Properties](#columnselection-properties)**  


## ColumnSelection Properties

The following are properties for `ColumnSelection`.

-   **[aggregation](#aggregation)**  


    How to aggregate the column’s data.

-   **[columnName](#columnname)**  


    Name of the selected column.

-   **[tableName](#tablename)**  


    Name of the column’s table.


### aggregation

How to aggregate the column’s data.

#### Signature

`public DataSource.QueryAggregation aggregation {get; set;}`



#### Property Value

Type: [DataSource.QueryAggregation](https://developer.salesforce.com/docs/platform/apex-ref/references/queryaggregation/apex-enum-datasource-queryaggregation.md)

### columnName

Name of the selected column.

#### Signature

`public String columnName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### tableName

Name of the column’s table.

#### Signature

`public String tableName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

