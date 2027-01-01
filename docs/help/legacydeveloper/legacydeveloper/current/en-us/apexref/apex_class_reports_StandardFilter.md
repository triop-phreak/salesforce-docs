---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 12acafe7c2e416de0a33f8122ce483c18275bbfb9abb55498eb5f9393cdebc8c
title: StandardFilter Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_StandardFilter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: dea68e449572cfb8f56073d98f0f50a4385fccdaa76ff0b56a756c8da4c47258
description: Contains information about the standard filter defined in the report, such as the filter field API name and filter value.Return the API name of the standard filter.Returns the standard filter value.Sets the API name of the standard filter.Sets the standard filter value.
---
# StandardFilter Class

Contains information about the standard filter defined in the report, such as the filter field API name and filter value.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## Usage

Use to get or set standard filters on a report. Standard filters vary by report type. For example, standard filters for reports on the Opportunity object are Show, Opportunity Status, and Probability.

- **[StandardFilter Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilter.htm#apex_reports_StandardFilter_methods)**

## StandardFilter Methods

The following are methods for StandardFilter.

- **[getName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilter.htm#apex_reports_StandardFilter_getName)**  
    Return the API name of the standard filter.
- **[getValue()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilter.htm#apex_reports_StandardFilter_getValue)**  
    Returns the standard filter value.
- **[setName(name)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilter.htm#apex_reports_StandardFilter_setName)**  
    Sets the API name of the standard filter.
- **[setValue(value)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardFilter.htm#apex_reports_StandardFilter_setValue)**  
    Sets the standard filter value.

### getName()

Return the API name of the standard filter.

#### Signature

public String getName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getValue()

Returns the standard filter value.

#### Signature

public String getValue()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### setName(name)

Sets the API name of the standard filter.

#### Signature

public void setName(String name)

#### Parameters

- **name**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: void

### setValue(value)

Sets the standard filter value.

#### Signature

public void setValue(String value)

#### Parameters

- **value**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: void