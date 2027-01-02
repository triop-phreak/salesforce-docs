---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f099078a8323229a68d57b406756cdb67b24d472e9093b95e999b8c8b6defd21
title: ReportFactWithSummaries Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportfactwithsummaries/apex-class-reports-reportfactwithsummaries.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportfactwithsummaries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bce785fd5bcad52fb0cc98d615328b9d6e5cf8857525a1d50b23f50c0a3b922
products:
  - Salesforce Platform
---

# ReportFactWithSummaries Class

Contains the fact map for the report, which represents the report’s data values, and includes summarized fields.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

The `ReportFactWithSummaries` class extends the `ReportFact` class. A `ReportFactWithSummaries` object is returned if `includeDetails` is set to `false` when the report is run.

## ReportFactWithSummaries Methods

The following are methods for `ReportFactWithSummaries`. All are instance methods.

-   **[getAggregates()](#getaggregates)**  


    Returns summary-level data for a report, including the record count.

-   **[getKey()](#getkey)**  


    Returns the unique identifier for a row or column grouping. This identifier can be used to index specific data values within each grouping.

-   **[toString()](#tostring)**  


    Returns a string.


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

### toString()

Returns a string.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

