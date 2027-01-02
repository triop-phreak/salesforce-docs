---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8825412d75cf1504b11fca31f1667a690688102709cc811cf790a24391daa38
title: SummaryValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/summaryvalue/apex-class-reports-summaryvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-summaryvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc18d48cbaebabecba65e6ac73242f5e39e6507c5e9c1928d34145cbbe219150
products:
  - Salesforce Platform
---

# SummaryValue Class

Contains summary data for a cell of the report.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## SummaryValue Methods

The following are methods for `SummaryValue`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the formatted summary data for a specified cell.

-   **[getValue()](#getvalue)**  


    Returns the numeric value of the summary data for a specified cell.


### getLabel()

Returns the formatted summary data for a specified cell.

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the numeric value of the summary data for a specified cell.

#### Syntax

`public Object getValue()`



#### Return Value

Type: Object

