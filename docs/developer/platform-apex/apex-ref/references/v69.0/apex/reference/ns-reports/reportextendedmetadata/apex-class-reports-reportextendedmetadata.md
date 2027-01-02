---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0782de4c8a8d4f65c18fc168f7a86fe17731ae7902a70280f522d48b00fe0cc0
title: ReportExtendedMetadata Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportextendedmetadata/apex-class-reports-reportextendedmetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportextendedmetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2222a7d89a3ac2d2a44bbac717d769aa3498eda1d52a9296b91b2c42a3fc4a87
products:
  - Salesforce Platform
---

# ReportExtendedMetadata Class

Contains report extended metadata for a tabular, summary, or matrix report.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

Report extended metadata provides additional, detailed metadata about summary and grouping fields, including data type and label information.

## ReportExtendedMetadata Methods

The following are methods for `ReportExtendedMetadata`. All are instance methods.

-   **[getAggregateColumnInfo()](#getaggregatecolumninfo)**  


    Returns all report summaries such as `Record Count`, `Sum`, `Average`, `Max`, `Min`, and custom summary formulas. Contains values for each summary that is listed in the report metadata.

-   **[getDetailColumnInfo()](#getdetailcolumninfo)**  


    Returns a map of two properties for each field that has detailed data identified by its unique API name. The detailed data fields are also listed in the report metadata.

-   **[getGroupingColumnInfo()](#getgroupingcolumninfo)**  


    Returns a map of each row or column grouping to its metadata. Contains values for each grouping that is identified in the groupingsDown and groupingsAcross lists.


### getAggregateColumnInfo()

Returns all report summaries such as `Record Count`, `Sum`, `Average`, `Max`, `Min`, and custom summary formulas. Contains values for each summary that is listed in the report metadata.

#### Syntax

`public MAP<String,Reports.AggregateColumn> getAggregateColumnInfo()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Reports.AggregateColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/aggregatecolumn/apex-class-reports-aggregatecolumn.md#aggregatecolumn-class)>

### getDetailColumnInfo()

Returns a map of two properties for each field that has detailed data identified by its unique API name. The detailed data fields are also listed in the report metadata.

#### Syntax

`public MAP<String,Reports.DetailColumn> getDetailColumnInfo()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Reports.DetailColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/detailcolumn/apex-class-reports-detailcolumn.md#detailcolumn-class)>

### getGroupingColumnInfo()

Returns a map of each row or column grouping to its metadata. Contains values for each grouping that is identified in the groupingsDown and groupingsAcross lists.

#### Syntax

`public MAP<String,Reports.GroupingColumn> getGroupingColumnInfo()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Reports.GroupingColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/groupingcolumn/apex-class-reports-groupingcolumn.md#groupingcolumn-class)>

