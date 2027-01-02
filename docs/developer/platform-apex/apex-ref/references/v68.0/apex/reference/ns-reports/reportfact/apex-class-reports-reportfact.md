---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96960be0884b2bb59e102c61bde776368612ad6b673d187d7e09ab4a384191e0
title: ReportFact Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportfact/apex-class-reports-reportfact.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportfact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4817f05228b84002474d23a9f1e4f67300c4881d9d2ac2b89fc1b0adda7cfa7d
products:
  - Salesforce Platform
---

# ReportFact Class

Contains the fact map for the report, which represents the report’s data values.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

`ReportFact` is the parent class of `ReportFactWithDetails` and `ReportFactWithSummaries`. If `includeDetails` is `true` when the report is run, the fact map is a `ReportFactWithDetails` object. If `includeDetails` is `false` when the report is run, the fact map is a `ReportFactWithSummaries` object.

## ReportFact Methods

The following are methods for `ReportFact`. All are instance methods.

-   **[getAggregates()](#getaggregates)**  


    Returns summary-level data for a report, including the record count.

-   **[getKey()](#getkey)**  


    Returns the unique identifier for a row or column grouping. This identifier can be used to index specific data values within each grouping.


### getAggregates()

Returns summary-level data for a report, including the record count.

#### Syntax

`public LIST<Reports.SummaryValue> getAggregates()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.SummaryValue](https://developer.salesforce.com/docs/platform/apex-ref/references/summaryvalue/apex-class-reports-summaryvalue.md#summaryvalue-class)>

### getKey()

Returns the unique identifier for a row or column grouping. This identifier can be used to index specific data values within each grouping.

#### Syntax

`public String getKey()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

