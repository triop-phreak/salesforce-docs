---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 06b9db20324fa62ba59e899690992c5a76bc1feda2587f9044244b15095b23b4
title: StandardFilterInfoPicklist Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_StandardFilterInfoPicklist.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfoPicklist.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 392a565f63aef1dba85f8a172b8a6caf631a401a035fc874ae6a18e2ce5f507f
description: Contains information about the standard filter picklist, such as the display name and type of the filter field, the default picklist value, and a list of all possible picklist values.Returns the default value for the standard filter picklist.Returns a list of standard filter picklist values.Returns the display name of the standard filter picklist.Returns the type of the standard filter picklist.
---
# StandardFilterInfoPicklist Class

Contains information about the standard filter picklist, such as the display name and type of the filter field, the default picklist value, and a list of all possible picklist values.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

- **[StandardFilterInfoPicklist Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfoPicklist.htm#apex_reports_StandardFilterInfoPicklist_methods)**

## StandardFilterInfoPicklist Methods

The following are methods for StandardFilterInfoPicklist.

- **[getDefaultValue()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfoPicklist.htm#apex_reports_StandardFilterInfoPicklist_getDefaultValue)**  
    Returns the default value for the standard filter picklist.
- **[getFilterValues()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfoPicklist.htm#apex_reports_StandardFilterInfoPicklist_getFilterValues)**  
    Returns a list of standard filter picklist values.
- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfoPicklist.htm#apex_reports_StandardFilterInfoPicklist_getLabel)**  
    Returns the display name of the standard filter picklist.
- **[getType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilterInfoPicklist.htm#apex_reports_StandardFilterInfoPicklist_getType)**  
    Returns the type of the standard filter picklist.

### getDefaultValue()

Returns the default value for the standard filter picklist.

#### Signature

public String getDefaultValue()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getFilterValues()

Returns a list of standard filter picklist values.

#### Signature

public List<Reports.FilterValue> getFilterValues()

#### Return Value

Type: List<[Reports.FilterValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_filtervalue.htm#apex_class_reports_filtervalue "Contains information about a filter value, such as the display name and API name.")\>

### getLabel()

Returns the display name of the standard filter picklist.

#### Signature

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getType()

Returns the type of the standard filter picklist.

#### Signature

public Reports.StandardFilterType getType()

#### Return Value

Type: [Reports.StandardFilterType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_StandardFilterType.htm#apex_enum_reports_StandardFilterType "The StandardFilterType enum describes the type of standard filters in a report. The getType() method returns a Reports.StandardFilterType enum value.")