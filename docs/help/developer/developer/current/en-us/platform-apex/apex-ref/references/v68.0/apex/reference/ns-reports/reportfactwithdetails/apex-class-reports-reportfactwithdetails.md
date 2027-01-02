---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c54716d723e33e7eaaae2e8a0eb1ceac0c283a4e9ca4d7a080ccd80ae61e681
title: ReportFactWithDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportfactwithdetails/apex-class-reports-reportfactwithdetails.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportfactwithdetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75be93e419ae6d80b70c765a0d47b05a30814f712fab957c5567def35f53e6ef
products:
  - Salesforce Platform
---

# ReportFactWithDetails Class

Contains the detailed fact map for the report, which represents the report’s data values.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

The `ReportFactWithDetails` class extends the `ReportFact` class. A `ReportFactWithDetails` object is returned if `includeDetails` is set to `true` when the report is run. To access the detail values, you’ll need to cast the return value of the `ReportResults.getFactMap` method to a `ReportFactWithDetails` object.

## ReportFactWithDetails Methods

The following are methods for `ReportFactWithDetails`. All are instance methods.

-   **[getAggregates()](#getaggregates)**  


    Returns summary-level data for a report, including the record count.

-   **[getKey()](#getkey)**  


    Returns the unique identifier for a row or column grouping. This identifier can be used to index specific data values within each grouping.

-   **[getRows()](#getrows)**  


    Returns a list of detailed report data in the order of the detail columns that are provided by the report metadata.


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

### getRows()

Returns a list of detailed report data in the order of the detail columns that are provided by the report metadata.

#### Syntax

`public LIST<Reports.ReportDetailRow> getRows()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportDetailRow](https://developer.salesforce.com/docs/platform/apex-ref/references/reportdetailrow/apex-class-reports-reportdetailrow.md#reportdetailrow-class)>

