---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c88a0fa4a23136ff6021ae306ea76fc92b88d2bc0549aa2336adee0463b3492d
title: StandardDateFilterDurationGroup Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_StandardDateFilterDurationGroup.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilterDurationGroup.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f233670ee17f4b6b72d5698181d8103d33190a4d5413b1c95dc274f7232d4a6
description: Contains information about the standard date filter groupings, such as the grouping display label and all standard date filters that fall under the grouping. Groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day, and custom values based on user-defined date ranges.Returns the display label for the standard date filter grouping.Returns the standard date filter groupings.
---
# StandardDateFilterDurationGroup Class

Contains information about the standard date filter groupings, such as the grouping display label and all standard date filters that fall under the grouping. Groupings include Calendar Year, Calendar Quarter, Calendar Month, Calendar Week, Fiscal Year, Fiscal Quarter, Day, and custom values based on user-defined date ranges.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

- **[StandardDateFilterDurationGroup Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilterDurationGroup.htm#apex_reports_StandardDateFilterDurationGroup_methods)**

## StandardDateFilterDurationGroup Methods

The following are methods for StandardDateFilterDurationGroup.

- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilterDurationGroup.htm#apex_reports_StandardDateFilterDurationGroup_getLabel)**  
    Returns the display label for the standard date filter grouping.
- **[getStandardDateFilterDurations()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilterDurationGroup.htm#apex_reports_StandardDateFilterDurationGroup_getStandardDateFilterDurations)**  
    Returns the standard date filter groupings.

### getLabel()

Returns the display label for the standard date filter grouping.

#### Signature

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getStandardDateFilterDurations()

Returns the standard date filter groupings.

#### Signature

public List<Reports.StandardDateFilterDuration> getStandardDateFilterDurations()

#### Return Value

Type: List<[Reports.StandardDateFilterDuration](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilterDuration.htm#apex_class_reports_StandardDateFilterDuration "Contains information about each standard date filter—also referred to as a relative date filter. It contains the API name and display label of the standard date filter duration as well as the start and end dates.")\>

For example, a standard filter date grouping might look like this:

Reports.StandardDateFilterDuration\[endDate=2015-12-31, label=Current FY, startDate=2015-01-01, value=THIS\_FISCAL\_YEAR\],                                 
Reports.StandardDateFilterDuration\[endDate=2014-12-31, label=Previous FY, startDate=2014-01-01, value=LAST\_FISCAL\_YEAR\],                                 
Reports.StandardDateFilterDuration\[endDate=2014-12-31, label=Previous 2 FY, startDate=2013-01-01, value=LAST\_N\_FISCAL\_YEARS:2\]