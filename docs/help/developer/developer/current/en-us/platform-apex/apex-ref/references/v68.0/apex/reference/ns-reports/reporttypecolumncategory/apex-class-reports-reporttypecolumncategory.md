---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1605933a82cb4f5932aa886ee3aaf4b419ead495264151cd1626db9656e9e8ef
title: ReportTypeColumnCategory Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reporttypecolumncategory/apex-class-reports-reporttypecolumncategory.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reporttypecolumncategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feecb9152e4e455e29cba64cd374a984f10b311288116a87eb18e963f67b36f1
products:
  - Salesforce Platform
---

# ReportTypeColumnCategory Class

Information about categories of fields in a report type.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

A report type column category is a set of fields that the report type grants access to. For example, an opportunity report has categories like *Opportunity Information* and *Primary Contact*. The Opportunity Information category has fields like *Amount*, *Probability*, and *Close Date*.

Get category information about a report by first getting the report metadata:


```apex
// Get the report ID
List <Report> reportList = [SELECT Id,DeveloperName FROM Report WHERE DeveloperName = 'Q1_Opportunities2' WITH USER_MODE];

String reportId = (String)reportList.get(0).get('Id');

// Describe the report
Reports.ReportDescribeResult describeResults = Reports.ReportManager.describeReport(reportId);

// Get report type metadata
Reports.ReportTypeMetadata reportTypeMetadata = describeResults.getReportTypeMetadata();

// Get report type column categories
List<Reports.ReportTypeColumnCategory> reportTypeColumnCategories = reportTypeMetadata.getCategories();

System.debug('reportTypeColumnCategories: ' + reportTypeColumnCategories);
```

## ReportTypeColumnCategory Methods

The following are methods for `ReportTypeColumnCategory`. All are instance methods.

-   **[getColumns()](#getcolumns)**  


    Returns information for all fields in the report type. The information is organized by each section’s unique API name.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of a section in the report type under which fields are organized. For example, in an Accounts with Contacts custom report type, `Account General` is the display name of the section that contains fields on general account information.


### getColumns()

Returns information for all fields in the report type. The information is organized by each section’s unique API name.

#### Syntax

`public MAP<String,Reports.ReportTypeColumn> getColumns()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Reports.ReportTypeColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/reporttypecolumn/apex-class-reports-reporttypecolumn.md#reporttypecolumn-class)>

### getLabel()

Returns the localized display name of a section in the report type under which fields are organized. For example, in an Accounts with Contacts custom report type, `Account General` is the display name of the section that contains fields on general account information.

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

