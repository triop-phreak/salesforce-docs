---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 70194fc6c3d868ef6d8b2af023a67eff0be68e170a8cf651ea348ac02065cba0
title: ReportFilter Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_reports_reportfilter.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b74bf31ef2b820899019b3ff74e9c423a764fa01319048f102a551a96a03d90
description: Contains information about a report filter, including column, operator, and value.Creates a new instance of the Reports.ReportFilter class. You can then set values by using the “set” methods.Creates a new instance of the Reports.ReportFilter class by using the specified parameters.Creates a new instance of the Reports.ReportFilter class by using the specified parameters.Creates a new instance of the Reports.ReportFilter class by using the specified parameters.Returns the unique API name for the field that’s being filtered.Returns the entity name used in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.Returns the type of report filter.Returns the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.Returns the value that the field is being filtered by. For example, the field Age can be filtered by a numeric value. Sets the unique API name for the field that’s being filtered.Sets the entity name to use in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.Sets the type of report filter.Sets the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.Sets the value by which a field can be filtered. For example, the field Age can be filtered by a numeric value.Returns a string representation of the filter.
---
# ReportFilter Class

Contains information about a report filter, including column, operator, and value.

## Namespace

[Reports](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Reports.htm "The Reports namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.")

- **[ReportFilter Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_constructors)**
- **[ReportFilter Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_methods)**

## ReportFilter Constructors

The following are constructors for ReportFilter.

- **[ReportFilter()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_ctor_2)**  
    Creates a new instance of the Reports.ReportFilter class. You can then set values by using the “set” methods.
- **[ReportFilter(column, operator, value)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_ctor)**  
    Creates a new instance of the Reports.ReportFilter class by using the specified parameters.
- **[ReportFilter(column, operator, value, filterType)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#unique_585462520)**  
    Creates a new instance of the Reports.ReportFilter class by using the specified parameters.
- **[ReportFilter(column, operator, value, filterType, entityName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_ctor_4)**  
    Creates a new instance of the Reports.ReportFilter class by using the specified parameters.

### ReportFilter()

Creates a new instance of the Reports.ReportFilter class. You can then set values by using the “set” methods.

#### Signature

public ReportFilter()

### ReportFilter(column, operator, value)

Creates a new instance of the Reports.ReportFilter class by using the specified parameters.

#### Signature

public ReportFilter(String column, String operator, String value)

#### Parameters

- **column**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **operator**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **value**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### ReportFilter(column, operator, value, filterType)

Creates a new instance of the Reports.ReportFilter class by using the specified parameters.

#### Syntax

public ReportFilterType(String column, String operator, String value, Reports.ReportFilterType filterType)

#### Parameters

- **column**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **operator**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **value**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **filterType**:
    
    Type: [ReportFilterType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_FilterType.htm "The types of values included in a report filter type.")

### ReportFilter(column, operator, value, filterType, entityName)

Creates a new instance of the Reports.ReportFilter class by using the specified parameters.

#### Syntax

public ReportFilterType(String column, String operator, String value, Reports.ReportFilterType filterType, String entityName)

#### Parameters

- **column**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **operator**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **value**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
- **filterType**:
    
    Type: [ReportFilterType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_FilterType.htm "The types of values included in a report filter type.")
- **entityName**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

## ReportFilter Methods

The following are methods for ReportFilter. All are instance methods.

- **[getColumn()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_getColumn)**  
    Returns the unique API name for the field that’s being filtered.
- **[getEntityName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_getEntityName)**  
    Returns the entity name used in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.
- **[getFilterType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_getFilterType)**  
    Returns the type of report filter.
- **[getOperator()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_getOperator)**  
    Returns the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.
- **[getValue()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_getValue)**  
    Returns the value that the field is being filtered by. For example, the field Age can be filtered by a numeric value.
- **[setColumn(column)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_setColumn)**  
    Sets the unique API name for the field that’s being filtered.
- **[setEntityName(entityName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_setEntityName)**  
    Sets the entity name to use in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.
- **[setFilterType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_setFilterType)**  
    Sets the type of report filter.
- **[setOperator(operator)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_setOperator)**  
    Sets the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.
- **[setValue(value)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_setValue)**  
    Sets the value by which a field can be filtered. For example, the field Age can be filtered by a numeric value.
- **[toString(column)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_reports_reportfilter.htm#apex_Reports_ReportFilter_toString)**  
    Returns a string representation of the filter.

### getColumn()

Returns the unique API name for the field that’s being filtered.

#### Syntax

public String getColumn()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getEntityName()

Returns the entity name used in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.

#### Syntax

public String getEntityName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getFilterType()

Returns the type of report filter.

#### Syntax

public String getFilterType()

#### Return Value

Type: [ReportFilterType Enum](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_reports_FilterType.htm "The types of values included in a report filter type.")

### getOperator()

Returns the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.

#### Syntax

public String getOperator()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getValue()

Returns the value that the field is being filtered by. For example, the field Age can be filtered by a numeric value.

#### Syntax

public String getValue()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### setColumn(column)

Sets the unique API name for the field that’s being filtered.

#### Syntax

public Void setColumn(String column)

#### Parameters

- **column**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: Void

### setEntityName(entityName)

Sets the entity name to use in the report filter. Use the entity name to handle ambiguous field names across entities, specifically when using cross filters.

#### Syntax

public Void setEntityName(String entityName)

#### Parameters

- **operator**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: Void

### setFilterType()

Sets the type of report filter.

#### Syntax

public Void setFilterType(String column)

#### Parameters

- **column**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: Void

### setOperator(operator)

Sets the unique API name for the condition that is used to filter a field, such as “greater than” or “not equal to.” Filter conditions depend on the data type of the field.

#### Syntax

public Void setOperator(String operator)

#### Parameters

- **operator**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: Void

### setValue(value)

Sets the value by which a field can be filtered. For example, the field Age can be filtered by a numeric value.

#### Syntax

public Void setValue(String value)

#### Parameters

- **value**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: Void

### toString(column)

Returns a string representation of the filter.

#### Signature

public String toString()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")