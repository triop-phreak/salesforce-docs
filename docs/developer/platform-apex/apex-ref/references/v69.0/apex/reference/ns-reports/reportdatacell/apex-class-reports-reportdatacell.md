---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90d251181114c7f9110cd269b47090aa1d58da08e71474dad345dd4032fcfd2d
title: ReportDataCell Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportdatacell/apex-class-reports-reportdatacell.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportdatacell.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2432f17bf7e322bff83e11fc8d899c8b298ddac77aeff7fbf20774a4f0355c6
products:
  - Salesforce Platform
---

# ReportDataCell Class

Contains the data for a cell in the report, including the display label and value.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportDataCell Methods

The following are methods for `ReportDataCell`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of the value of a specified cell in the report.

-   **[getValue()](#getvalue)**  


    Returns the value of a specified cell of a detail row of a report.


### getLabel()

Returns the localized display name of the value of a specified cell in the report.

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the value of a specified cell of a detail row of a report.

#### Syntax

`public Object getValue()`



#### Return Value

Type: Object

