---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d6bae1a4682e0e9e231e2799dc0aa466c4482105ecba747b4f0e50e0ec57e4d
title: ReportResults Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportresults/apex-class-reports-reportresults.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportresults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bf77a79bab8f9bcbb239c222f652281216d22d271cba274f71de5f5bb1c475f
products:
  - Salesforce Platform
---

# ReportResults Class

Contains the results of running a report.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportResults Methods

The following are methods for `ReportResults`. All are instance methods.

-   **[getAllData()](#getalldata)**  


    Returns all report data.

-   **[getFactMap()](#getfactmap)**  


    Returns summary-level data or summary and detailed data for each row or column grouping. Detailed data is available if the `includeDetails` parameter is set to `true` when the report is run.

-   **[getGroupingsAcross()](#getgroupingsacross)**  


    Returns a collection of column groupings, keys, and values.

-   **[getGroupingsDown()](#getgroupingsdown)**  


    Returns a collection of row groupings, keys, and values.

-   **[getHasDetailRows()](#gethasdetailrows)**  


    Returns information about whether the fact map has detail rows.

-   **[getReportExtendedMetadata()](#getreportextendedmetadata)**  


    Returns additional, detailed metadata about the report, including data type and label information for groupings and summaries.

-   **[getReportMetadata()](#getreportmetadata)**  


    Returns metadata about the report, including grouping and summary information.


### getAllData()

Returns all report data.

#### Syntax

`public Boolean getAllData()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

When `true`, indicates that all report results are returned.

When `false`, indicates that results are returned for the same number of rows as in a report run in Salesforce.

**note:** For reports that contain too many records, use filters to refine results.

### getFactMap()

Returns summary-level data or summary and detailed data for each row or column grouping. Detailed data is available if the `includeDetails` parameter is set to `true` when the report is run.

#### Syntax

`public MAP<String,Reports.ReportFact> getFactMap()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Reports.ReportFact](https://developer.salesforce.com/docs/platform/apex-ref/references/reportfact/apex-class-reports-reportfact.md#reportfact-class)>

### getGroupingsAcross()

Returns a collection of column groupings, keys, and values.

#### Syntax

`public Reports.Dimension getGroupingsAcross()`



#### Return Value

Type: [Reports.Dimension](https://developer.salesforce.com/docs/platform/apex-ref/references/dimension/apex-class-reports-dimension.md#dimension-class)

### getGroupingsDown()

Returns a collection of row groupings, keys, and values.

#### Syntax

`public Reports.Dimension getGroupingsDown()`



#### Return Value

Type: [Reports.Dimension](https://developer.salesforce.com/docs/platform/apex-ref/references/dimension/apex-class-reports-dimension.md#dimension-class)

### getHasDetailRows()

Returns information about whether the fact map has detail rows.

#### Syntax

`public Boolean getHasDetailRows()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

-   When `true`, indicates that the fact map returns values for summary-level and record-level data.
-   When `false`, indicates that the fact map returns summary values.

### getReportExtendedMetadata()

Returns additional, detailed metadata about the report, including data type and label information for groupings and summaries.

#### Syntax

`public Reports.ReportExtendedMetadata getReportExtendedMetadata()`



#### Return Value

Type: [Reports.ReportExtendedMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportextendedmetadata/apex-class-reports-reportextendedmetadata.md#reportextendedmetadata-class)

### getReportMetadata()

Returns metadata about the report, including grouping and summary information.

#### Syntax

`public Reports.ReportMetadata getReportMetadata()`



#### Return Value

Type: [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)

