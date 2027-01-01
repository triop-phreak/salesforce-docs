---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c6e3a47ae6aa451947ea536fa5bb9c54216e0356abcc94f9ca9bcc0409388bca
title: ReportType Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_reporttype.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttype.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21861cfd3323185e7cc3d50fd85cacd1002241ebee2d6afac2fff088f81ff927
description: Contains the unique API name and display name for the report type.Returns the localized display name of the report type.Returns the unique identifier of the report type.
---
# ReportType Class

Contains the unique API name and display name for the report type.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## ReportType Methods

The following are methods for ReportType. All are instance methods.

- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttype.htm#apex_Reports_ReportType_getLabel)**  
    Returns the localized display name of the report type.
- **[getType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttype.htm#apex_Reports_ReportType_getType)**  
    Returns the unique identifier of the report type.

### getLabel()

Returns the localized display name of the report type.

#### Syntax

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getType()

Returns the unique identifier of the report type.

#### Syntax

public String getType()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")