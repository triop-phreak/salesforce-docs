---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b5ba019c52032a4412819ab5b6c2e0888e77497e7cecfb3c9d62dbe77e65908
title: ReportManager Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportmanager/apex-class-reports-reportmanager.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportmanager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c7fa871531a0c5de9402fa7ebefb8ca1eda014951597cfb21306873a62dd38e
products:
  - Salesforce Platform
---

# ReportManager Class

Runs a report synchronously or asynchronously and with or without details.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

Gets instances of reports and describes the metadata of Reports.

## ReportManager Methods

The following are methods for `ReportManager`. All methods are static.

-   **[describeReport(reportId)](#describereportreportid)**  


    Retrieves report, report type, and extended metadata for a tabular, summary, or matrix report.

-   **[getDatatypeFilterOperatorMap()](#getdatatypefilteroperatormap)**  


    Lists the field data types that you can use to filter the report.

-   **[getReportInstance(instanceId)](#getreportinstanceinstanceid)**  


    Retrieves results for an instance of a report that has been run asynchronously. The settings you use when you run your asynchronous report determine whether you can retrieve summary data or detailed data.

-   **[getReportInstances(reportId)](#getreportinstancesreportid)**  


    Returns a list of instances for a report that was run asynchronously. Each item in the list represents a separate instance of the report, with metadata for the time at which the report was run.

-   **[runAsyncReport(reportId, reportMetadata, includeDetails)](#runasyncreportreportid-reportmetadata-includedetails)**  


    Runs a report asynchronously with the report ID. Includes details if _includeDetails_ is set to `true`. Filters the report based on the report metadata in _reportMetadata_.

-   **[runAsyncReport(reportId, includeDetails)](#runasyncreportreportid-includedetails)**  


    Runs a report asynchronously with the report ID. Includes details if _includeDetails_ is set to `true`.

-   **[runAsyncReport(reportId, reportMetadata)](#runasyncreportreportid-reportmetadata)**  


    Runs a report asynchronously with the report ID. Filters the results based on the report metadata in _reportMetadata_.

-   **[runAsyncReport(reportId)](#runasyncreportreportid)**  


    Runs a report asynchronously with the report ID.

-   **[runReport(reportId, reportMetadata, includeDetails)](#runreportreportid-reportmetadata-includedetails)**  


    Runs a report immediately with the report ID. Includes details if _includeDetails_ is set to `true`. Filters the results based on the report metadata in _reportMetadata_.

-   **[runReport(reportId, includeDetails)](#runreportreportid-includedetails)**  


    Runs a report immediately with the report ID. Includes details if _includeDetails_ is set to `true`.

-   **[runReport(reportId, reportMetadata)](#runreportreportid-reportmetadata)**  


    Runs a report immediately with the report ID. Filters the results based on the report metadata in _rmData_.

-   **[runReport(reportId)](#runreportreportid)**  


    Runs a report immediately with the report ID.


### describeReport(reportId)

Retrieves report, report type, and extended metadata for a tabular, summary, or matrix report.

#### Syntax

`public static Reports.ReportDescribeResult describeReport(Id reportId)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: [Reports.ReportDescribeResult](https://developer.salesforce.com/docs/platform/apex-ref/references/reportdescriberesult/apex-class-reports-reportdescriberesult.md#reportdescriberesult-class)

### getDatatypeFilterOperatorMap()

Lists the field data types that you can use to filter the report.

#### Syntax

`public static MAP<String,LIST<Reports.FilterOperator>> getDatatypeFilterOperatorMap()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.FilterOperator](https://developer.salesforce.com/docs/platform/apex-ref/references/filteroperator/apex-class-reports-filteroperator.md#filteroperator-class)>>

### getReportInstance(instanceId)

Retrieves results for an instance of a report that has been run asynchronously. The settings you use when you run your asynchronous report determine whether you can retrieve summary data or detailed data.

#### Syntax

`public static Reports.ReportInstance getReportInstance(Id instanceId)`



#### Parameters

-   **_instanceId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

### getReportInstances(reportId)

Returns a list of instances for a report that was run asynchronously. Each item in the list represents a separate instance of the report, with metadata for the time at which the report was run.

#### Syntax

`public static LIST<Reports.ReportInstance> getReportInstances(Id reportId)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)>

### runAsyncReport(reportId, reportMetadata, includeDetails)

Runs a report asynchronously with the report ID. Includes details if _includeDetails_ is set to `true`. Filters the report based on the report metadata in _reportMetadata_.

#### Syntax

`public static Reports.ReportInstance runAsyncReport(Id reportId, Reports.ReportMetadata reportMetadata, Boolean includeDetails)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_reportMetadata_**:

    Type: [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)

-   **_includeDetails_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

### runAsyncReport(reportId, includeDetails)

Runs a report asynchronously with the report ID. Includes details if _includeDetails_ is set to `true`.

#### Syntax

`public static Reports.ReportInstance runAsyncReport(Id reportId, Boolean includeDetails)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_includeDetails_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

### runAsyncReport(reportId, reportMetadata)

Runs a report asynchronously with the report ID. Filters the results based on the report metadata in _reportMetadata_.

#### Syntax

`public static Reports.ReportInstance runAsyncReport(Id reportId, Reports.ReportMetadata reportMetadata)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_reportMetadata_**:

    Type: [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)


#### Return Value

Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

### runAsyncReport(reportId)

Runs a report asynchronously with the report ID.

#### Syntax

`public static Reports.ReportInstance runAsyncReport(Id reportId)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: [Reports.ReportInstance](https://developer.salesforce.com/docs/platform/apex-ref/references/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)

### runReport(reportId, reportMetadata, includeDetails)

Runs a report immediately with the report ID. Includes details if _includeDetails_ is set to `true`. Filters the results based on the report metadata in _reportMetadata_.

#### Syntax

`public static Reports.ReportResults runReport(Id reportId, Reports.ReportMetadata reportMetadata, Boolean includeDetails)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_reportMetadata_**:

    Type: [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)

-   **_includeDetails_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Reports.ReportResults](https://developer.salesforce.com/docs/platform/apex-ref/references/reportresults/apex-class-reports-reportresults.md#reportresults-class)

### runReport(reportId, includeDetails)

Runs a report immediately with the report ID. Includes details if _includeDetails_ is set to `true`.

#### Syntax

`public static Reports.ReportResults runReport(Id reportId, Boolean includeDetails)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_includeDetails_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: [Reports.ReportResults](https://developer.salesforce.com/docs/platform/apex-ref/references/reportresults/apex-class-reports-reportresults.md#reportresults-class)

### runReport(reportId, reportMetadata)

Runs a report immediately with the report ID. Filters the results based on the report metadata in _rmData_.

#### Syntax

`public static Reports.ReportResults runReport(Id reportId, Reports.ReportMetadata reportMetadata)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

-   **_reportMetadata_**:

    Type: [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class) [Reports.ReportMetadata](https://developer.salesforce.com/docs/platform/apex-ref/references/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)


#### Return Value

Type: [Reports.ReportResults](https://developer.salesforce.com/docs/platform/apex-ref/references/reportresults/apex-class-reports-reportresults.md#reportresults-class)

### runReport(reportId)

Runs a report immediately with the report ID.

#### Syntax

`public static Reports.ReportResults runReport(Id reportId)`



#### Parameters

-   **_reportId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: [Reports.ReportResults](https://developer.salesforce.com/docs/platform/apex-ref/references/reportresults/apex-class-reports-reportresults.md#reportresults-class)

