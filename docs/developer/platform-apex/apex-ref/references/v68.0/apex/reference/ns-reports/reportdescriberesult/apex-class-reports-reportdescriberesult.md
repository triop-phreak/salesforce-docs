---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 488b00ad03d8022d2860fa5e080181e765b32d60d9018841ff51e73f9497e79e
title: ReportDescribeResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportdescriberesult/apex-class-reports-reportdescriberesult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportdescriberesult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dd723db89292b80e3ff6d6fac1c346bb834fe1f87b842bc0ee0485775de8749
products:
  - Salesforce Platform
---

# ReportDescribeResult Class

Contains report, report type, and extended metadata for a tabular, summary, or matrix report.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportDescribeResult Methods

The following are methods for `ReportDescribeResult`. All are instance methods.

-   **[getReportExtendedMetadata()](#getreportextendedmetadata)**  


    Returns additional information about grouping and summaries.

-   **[getReportMetadata()](#getreportmetadata)**  


    Returns unique identifiers for groupings and summaries.

-   **[getReportTypeMetadata()](#getreporttypemetadata)**  


    Returns the fields in each section of a report type, plus filtering information for those fields.


### getReportExtendedMetadata()

Returns additional information about grouping and summaries.

#### Syntax

`public Reports.ReportExtendedMetadata getReportExtendedMetadata()`



#### Return Value

Type: [Reports.ReportExtendedMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportextendedmetadata/apex-class-reports-reportextendedmetadata.md#reportextendedmetadata-class)

### getReportMetadata()

Returns unique identifiers for groupings and summaries.

#### Syntax

`public Reports.ReportMetadata getReportMetadata()`



#### Return Value

Type: [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)

### getReportTypeMetadata()

Returns the fields in each section of a report type, plus filtering information for those fields.

#### Syntax

`public Reports.ReportTypeMetadata getReportTypeMetadata()`



#### Return Value

Type: [Reports.ReportTypeMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reporttypemetadata/apex-class-reports-reporttypemetadata.md#reporttypemetadata-class)

