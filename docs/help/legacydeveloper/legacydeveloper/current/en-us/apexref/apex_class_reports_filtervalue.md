---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d467c47bb9c50e3aecf47abfc00843aaaa979901b4b995840ca7e696241824c0
title: FilterValue Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_filtervalue.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_filtervalue.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a10858eacb8ba05471f41e84870b9cc756ca82b07d6bd9b2551d958d3d27813b
description: Contains information about a filter value, such as the display name and API name.Returns the localized display name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. Returns the unique API name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered.
---
# FilterValue Class

Contains information about a filter value, such as the display name and API name.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

## FilterValue Methods

The following are methods for FilterValue. All are instance methods.

- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_filtervalue.htm#apex_Reports_FilterValue_getLabel)**  
    Returns the localized display name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered.
- **[getName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_filtervalue.htm#apex_Reports_FilterValue_getName)**  
    Returns the unique API name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered.

### getLabel()

Returns the localized display name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. 

#### Syntax

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getName()

Returns the unique API name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. 

#### Syntax

public String getName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")