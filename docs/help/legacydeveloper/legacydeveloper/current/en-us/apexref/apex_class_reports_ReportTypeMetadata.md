---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0b3f4b13dd2445d2aa4bd9616c1c94505c87f8ab5f3e000772ba5208c083a537
title: ReportTypeMetadata Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_ReportTypeMetadata.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 995960644fa196551b3609a7c7f03d059e8e9514a4ef4c70bde320765e6381b1
description: Contains report type metadata, which gives you information about the fields that are available in each section of the report type, plus filter information for those fields.Returns all fields in the report type. The fields are organized by section.Returns the default division and a list of all possible divisions that can be applied to this type of report.Returns information about the scopes that can be applied to this type of report.Returns information about the standard date filter groupings that can be applied to this type of report. Standard date filter groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day and a custom value based on a user-defined date range.Returns information about standard date filters that can be applied to this type of report.
---
# ReportTypeMetadata Class

Contains report type metadata, which gives you information about the fields that are available in each section of the report type, plus filter information for those fields.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

- **[ReportTypeMetadata Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm#apex_Reports_ReportTypeMetadata_methods)**

## ReportTypeMetadata Methods

The following are methods for ReportTypeMetadata. All are instance methods.

- **[getCategories()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm#apex_Reports_ReportTypeMetadata_getCategories)**  
    Returns all fields in the report type. The fields are organized by section.
- **[getDivisionInfo()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm#apex_reports_ReportTypeMetadata_getDivisionInfo)**  
    Returns the default division and a list of all possible divisions that can be applied to this type of report.
- **[getScopeInfo()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm#apex_reports_ReportTypeMetadata_getScopeInfo)**  
    Returns information about the scopes that can be applied to this type of report.
- **[getStandardDateFilterDurationGroups()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm#apex_reports_ReportTypeMetadata_getStandardDateFilterDurationGroups)**  
    Returns information about the standard date filter groupings that can be applied to this type of report. Standard date filter groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day and a custom value based on a user-defined date range.
- **[getStandardFilterInfos()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportTypeMetadata.htm#apex_reports_ReportTypeMetadata_getStandardFilterInfos)**  
    Returns information about standard date filters that can be applied to this type of report.

### getCategories()

Returns all fields in the report type. The fields are organized by section.

#### Syntax

public LIST<Reports.ReportTypeColumnCategory> getCategories()

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[Reports.ReportTypeColumnCategory](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumncategory.htm#apex_class_reports_reporttypecolumncategory "Information about categories of fields in a report type.")\>

### getDivisionInfo()

Returns the default division and a list of all possible divisions that can be applied to this type of report.

#### Signature

public Reports.ReportDivisionInfo getDivisionInfo()

#### Return Value

Type: [Reports.ReportDivisionInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportDivisionInfo.htm#apex_class_reports_ReportDivisionInfo "Contains information about the divisions that can be used to filter a report.")

### getScopeInfo()

Returns information about the scopes that can be applied to this type of report.

#### Signature

public Reports.ReportScopeInfo getScopeInfo()

#### Return Value

Type: [Reports.ReportScopeInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_ReportScopeInfo.htm#apex_class_reports_ReportScopeInfo "Contains information about possible scope values that you can choose. Scope values depend on the report type. For example, you can set the scope for opportunity reports to All opportunities, My team’s opportunities, or My opportunities.")

### getStandardDateFilterDurationGroups()

Returns information about the standard date filter groupings that can be applied to this type of report. Standard date filter groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day and a custom value based on a user-defined date range.

#### Signature

public List<Reports.StandardDateFilterDurationGroup> getStandardDateFilterDurationGroups()

#### Return Value

Type: List<[Reports.StandardDateFilterDurationGroup](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilterDurationGroup.htm#apex_class_reports_StandardDateFilterDurationGroup "Contains information about the standard date filter groupings, such as the grouping display label and all standard date filters that fall under the grouping. Groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day, and custom values based on user-defined date ranges.")\>

### getStandardFilterInfos()

Returns information about standard date filters that can be applied to this type of report.

#### Signature

public Map<String,Reports.StandardFilterInfo> getStandardFilterInfos()

#### Return Value

Type: Map<String,[Reports.StandardFilterInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfo.htm#apex_class_reports_StandardFilterInfo "Is an abstract base class for an object that provides standard filter information.")\>