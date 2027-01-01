---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 89751f888e5530954bdb88796e1244a365b9cd8e1ee267736205a67391e04505
title: ReportTypeColumn Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_reporttypecolumn.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8895900f5fd99f828ecffeb4cb72ab6db4d301e175a6a8cdb9973b76f35df2e
description: Contains detailed report type metadata about a field, including data type, display name, and filter values.Returns the data type of the field.If the field data type is picklist, multi-select picklist, boolean, or checkbox, returns all filter values for a field. For example, checkbox fields always have a value of true or false. For fields of other data types, the filter value is an empty array, because their values can’t be determined.If the field is of a type that can’t be filtered, returns False. For example, fields of the type Encrypted Text can’t be filtered.Returns the localized display name of the field.Returns the unique API name of the field.
---
# ReportTypeColumn Class

Contains detailed report type metadata about a field, including data type, display name, and filter values.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## ReportTypeColumn Methods

The following are methods for ReportTypeColumn. All are instance methods.

- **[getDataType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm#apex_Reports_ReportTypeColumn_getDataType)**  
    Returns the data type of the field.
- **[getFilterValues()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm#apex_Reports_ReportTypeColumn_getFilterValues)**  
    If the field data type is picklist, multi-select picklist, boolean, or checkbox, returns all filter values for a field. For example, checkbox fields always have a value of true or false. For fields of other data types, the filter value is an empty array, because their values can’t be determined.
- **[getFilterable()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm#apex_Reports_ReportTypeColumn_getFilterable)**  
    If the field is of a type that can’t be filtered, returns False. For example, fields of the type Encrypted Text can’t be filtered.
- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm#apex_Reports_ReportTypeColumn_getLabel)**  
    Returns the localized display name of the field.
- **[getName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reporttypecolumn.htm#apex_Reports_ReportTypeColumn_getName)**  
    Returns the unique API name of the field.

### getDataType()

Returns the data type of the field.

#### Syntax

public Reports.ColumnDataType getDataType()

#### Return Value

Type: [Reports.ColumnDataType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_columndatatype.htm "The Reports.ColumnDataType enum describes the type of data in a column. It is returned by the getDataType method.")

### getFilterValues()

If the field data type is picklist, multi-select picklist, boolean, or checkbox, returns all filter values for a field. For example, checkbox fields always have a value of true or false. For fields of other data types, the filter value is an empty array, because their values can’t be determined.

#### Syntax

public LIST<Reports.FilterValue> getFilterValues()

#### Return Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[Reports.FilterValue](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_filtervalue.htm#apex_class_reports_filtervalue "Contains information about a filter value, such as the display name and API name.")\>

### getFilterable()

If the field is of a type that can’t be filtered, returns False. For example, fields of the type Encrypted Text can’t be filtered.

#### Syntax

public Boolean getFilterable()

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

### getLabel()

Returns the localized display name of the field.

#### Syntax

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getName()

Returns the unique API name of the field.

#### Syntax

public String getName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")