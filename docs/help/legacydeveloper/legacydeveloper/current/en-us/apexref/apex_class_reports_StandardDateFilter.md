---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: fcdd6496de72188d853c5919250a21226c6542169a219bdb1e4604fd1145f144
title: StandardDateFilter Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_StandardDateFilter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6f3a4296ad484d572d81418976db73fb562011f3272690ab288cda5b0737c2e
description: Contains information about standard date filter available in the report—for example, the API name, start date, and end date of the standard date filter duration as well as the API name of the date field on which the filter is placed.Returns the API name of the standard date filter column.Returns duration information about a standard date filter, such as start date, end date, and display name and API name of the date filter.Returns the end date of the standard date filter.Returns the start date for the standard date filter.Sets the API name of the standard date filter column.Sets the API name of the standard date filter.Sets the end date for the standard date filter.Sets the start date for the standard date filter.
---
# StandardDateFilter Class

Contains information about standard date filter available in the report—for example, the API name, start date, and end date of the standard date filter duration as well as the API name of the date field on which the filter is placed.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

- **[StandardDateFilter Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_methods)**

## StandardDateFilter Methods

The following are methods for StandardDateFilter.

- **[getColumn()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_getColumn)**  
    Returns the API name of the standard date filter column.
- **[getDurationValue()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_getDurationValue)**  
    Returns duration information about a standard date filter, such as start date, end date, and display name and API name of the date filter.
- **[getEndDate()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_getEndDate)**  
    Returns the end date of the standard date filter.
- **[getStartDate()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_getStartDate)**  
    Returns the start date for the standard date filter.
- **[setColumn(standardDateFilterColumnName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_setColumn)**  
    Sets the API name of the standard date filter column.
- **[setDurationValue(durationName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_setDurationValue)**  
    Sets the API name of the standard date filter.
- **[setEndDate(endDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_setEndDate)**  
    Sets the end date for the standard date filter.
- **[setStartDate(startDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_StandardDateFilter.htm#apex_reports_StandardDateFilter_setStartDate)**  
    Sets the start date for the standard date filter.

### getColumn()

Returns the API name of the standard date filter column.

#### Signature

public String getColumn()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getDurationValue()

Returns duration information about a standard date filter, such as start date, end date, and display name and API name of the date filter.

#### Signature

public String getDurationValue()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getEndDate()

Returns the end date of the standard date filter.

#### Signature

public String getEndDate()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getStartDate()

Returns the start date for the standard date filter.

#### Signature

public String getStartDate()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### setColumn(standardDateFilterColumnName)

Sets the API name of the standard date filter column.

#### Signature

public void setColumn(String standardDateFilterColumnName)

#### Parameters

- **standardDateFilterColumnName**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: void

### setDurationValue(durationName)

Sets the API name of the standard date filter.

#### Signature

public void setDurationValue(String durationName)

#### Parameters

- **durationName**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: void

### setEndDate(endDate)

Sets the end date for the standard date filter.

#### Signature

public void setEndDate(String endDate)

#### Parameters

- **endDate**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: void

### setStartDate(startDate)

Sets the start date for the standard date filter.

#### Signature

public void setStartDate(String startDate)

#### Parameters

- **startDate**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: void