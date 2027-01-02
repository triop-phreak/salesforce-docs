---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 687a85bf63f7b53dcd047a715747223adaca7d9472f5044091d0de471d57df15
title: FilterValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/filtervalue/apex-class-reports-filtervalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-filtervalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b083e7937448dc732f02240d733ca5129ac614ab92e03a1978106fe4d4444b1
products:
  - Salesforce Platform
---

# FilterValue Class

Contains information about a filter value, such as the display name and API name.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## FilterValue Methods

The following are methods for `FilterValue`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. 

-   **[getName()](#getname)**  


    Returns the unique API name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. 


### getLabel()

Returns the localized display name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. 

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

Returns the unique API name of the filter value. Possible values for this name are restricted based on the data type of the column being filtered. 

#### Syntax

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

