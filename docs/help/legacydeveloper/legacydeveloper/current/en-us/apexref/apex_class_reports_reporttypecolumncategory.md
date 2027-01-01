---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: daab98a43d0016d7eb8edde9d693c51baffc09ee1aa21208516f8a1ea901b8a1
title: ReportTypeColumnCategory Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_reporttypecolumncategory.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumncategory.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6058734b69b24e31105b19ef07adb8989af844779a48b1cc2945631b079e2cfc
description: Information about categories of fields in a report type.Returns information for all fields in the report type. The information is organized by each section’s unique API name.Returns the localized display name of a section in the report type under which fields are organized. For example, in an Accounts with Contacts custom report type, Account General is the display name of the section that contains fields on general account information.
---
# ReportTypeColumnCategory Class

Information about categories of fields in a report type.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## Usage

A report type column category is a set of fields that the report type grants access to. For example, an opportunity report has categories like _Opportunity Information_ and _Primary Contact_. The Opportunity Information category has fields like _Amount_, _Probability_, and _Close Date_.

Get category information about a report by first getting the report metadata:

// Get the report ID
List <Report> reportList = \[SELECT Id,DeveloperName FROM Report WHERE DeveloperName = 'Q1\_Opportunities2' WITH USER\_MODE\];

String reportId = (String)reportList.get(0).get('Id');

// Describe the report
Reports.ReportDescribeResult describeResults = Reports.ReportManager.describeReport(reportId);

// Get report type metadata
Reports.ReportTypeMetadata reportTypeMetadata = describeResults.getReportTypeMetadata();

// Get report type column categories
List<Reports.ReportTypeColumnCategory> reportTypeColumnCategories = reportTypeMetadata.getCategories();

System.debug('reportTypeColumnCategories: ' + reportTypeColumnCategories);

## ReportTypeColumnCategory Methods

The following are methods for ReportTypeColumnCategory. All are instance methods.

- **[getColumns()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumncategory.htm#apex_Reports_ReportTypeColumnCategory_getColumns)**  
    Returns information for all fields in the report type. The information is organized by each section’s unique API name.
- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumncategory.htm#apex_Reports_ReportTypeColumnCategory_getLabel)**  
    Returns the localized display name of a section in the report type under which fields are organized. For example, in an Accounts with Contacts custom report type, Account General is the display name of the section that contains fields on general account information.

### getColumns()

Returns information for all fields in the report type. The information is organized by each section’s unique API name.

#### Syntax

public MAP<String,Reports.ReportTypeColumn> getColumns()

#### Return Value

Type: [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type."),[Reports.ReportTypeColumn](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm#apex_class_reports_reporttypecolumn "Contains detailed report type metadata about a field, including data type, display name, and filter values.")\>

### getLabel()

Returns the localized display name of a section in the report type under which fields are organized. For example, in an Accounts with Contacts custom report type, Account General is the display name of the section that contains fields on general account information.

#### Syntax

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")