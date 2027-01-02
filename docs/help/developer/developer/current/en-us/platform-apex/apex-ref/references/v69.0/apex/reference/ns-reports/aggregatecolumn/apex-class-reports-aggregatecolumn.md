---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 937dc62a9881a305596541d47c21a2447d852f3d07e9d1412849f5c9e8f716c0
title: AggregateColumn Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/aggregatecolumn/apex-class-reports-aggregatecolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-aggregatecolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4815fa219864259f9496bc0f90d47cc3217aa6f125df967bed1741e446386f2
products:
  - Salesforce Platform
---

# AggregateColumn Class

Contains methods for describing summary fields such as Record Count, Sum, Average, Max, Min, and custom summary formulas. Includes name, label, data type, and grouping context.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## AggregateColumn Methods

The following are methods for `AggregateColumn`. All are instance methods.

-   **[getName()](#getname)**  


    Returns the unique API name of the summary field.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name for the summarized or custom summary formula field.

-   **[getDataType()](#getdatatype)**  


    Returns the data type of the summarized or custom summary formula field.

-   **[getAcrossGroupingContext()](#getacrossgroupingcontext)**  


    Returns the column grouping in the report where the summary field is displayed.

-   **[getDownGroupingContext()](#getdowngroupingcontext)**  


    Returns the row grouping in the report where the summary field is displayed.


### getName()

Returns the unique API name of the summary field.

#### Syntax

`public String getName()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the localized display name for the summarized or custom summary formula field.

#### Syntax

`public String getLabel()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDataType()

Returns the data type of the summarized or custom summary formula field.

#### Syntax

`public Reports.ColumnDataType getDataType()`

#### Return Value

Type: [Reports.ColumnDataType](https://developer.salesforce.com/docs/platform/apex-ref/references/columndatatype/apex-enum-reports-columndatatype.md)

### getAcrossGroupingContext()

Returns the column grouping in the report where the summary field is displayed.

#### Syntax

`public String getAcrossGroupingContext()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDownGroupingContext()

Returns the row grouping in the report where the summary field is displayed.

#### Syntax

`public String getDownGroupingContext()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

