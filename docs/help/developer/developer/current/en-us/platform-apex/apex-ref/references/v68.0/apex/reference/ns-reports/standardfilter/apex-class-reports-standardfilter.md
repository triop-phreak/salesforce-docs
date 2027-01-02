---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c79c27c60b5cd5803cc9547a4e8604217820b606c166c7682257f88c4e629676
title: StandardFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/standardfilter/apex-class-reports-standardfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-standardfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43499d89302105b8d4dc898ad3f4e3f901d6cb2d1da457374178a0db29ac79e8
products:
  - Salesforce Platform
---

# StandardFilter Class

Contains information about the standard filter defined in the report, such as the filter field API name and filter value.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

Use to get or set standard filters on a report. Standard filters vary by report type. For example, standard filters for reports on the Opportunity object are Show, Opportunity Status, and Probability.

-   **[StandardFilter Methods](#standardfilter-methods)**  


## StandardFilter Methods

The following are methods for `StandardFilter`.

-   **[getName()](#getname)**  


    Return the API name of the standard filter.

-   **[getValue()](#getvalue)**  


    Returns the standard filter value.

-   **[setName(name)](#setnamename)**  


    Sets the API name of the standard filter.

-   **[setValue(value)](#setvaluevalue)**  


    Sets the standard filter value.


### getName()

Return the API name of the standard filter.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the standard filter value.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setName(name)

Sets the API name of the standard filter.

#### Signature

`public void setName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setValue(value)

Sets the standard filter value.

#### Signature

`public void setValue(String value)`



#### Parameters

-   **_value_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

