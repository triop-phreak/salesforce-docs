---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 83a9dc7d15dd62c466bf3c76c3113c65a18f37a506daf8f98124920097ed1cf1
title: ReportDetailRow Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_reportdetailrow.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportdetailrow.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a3a8e3e884d94aea0cabd8073fdb38aacfda5be623aa9a5d045973bd46b3bc
description: Contains data cells for a detail row of a report.Returns a list of data cells for a detail row.
---
# ReportDetailRow Class

Contains data cells for a detail row of a report.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## ReportDetailRow Methods

The following are methods for ReportDetailRow. All are instance methods.

- **[getDataCells()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportdetailrow.htm#apex_Reports_ReportDetailRow_getDataCells)**  
    Returns a list of data cells for a detail row.

### getDataCells()

Returns a list of data cells for a detail row.

#### Syntax

public LIST<Reports.ReportDataCell> getDataCells()

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[Reports.ReportDataCell](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportdatacell.htm#apex_class_reports_reportdatacell "Contains the data for a cell in the report, including the display label and value.")\>