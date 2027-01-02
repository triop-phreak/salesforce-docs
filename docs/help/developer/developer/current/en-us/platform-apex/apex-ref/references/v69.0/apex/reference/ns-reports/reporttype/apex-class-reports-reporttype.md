---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3caef4015b78ede05e30e7c3517dec687dd5d40931979e2495e11a7f0fb1992
title: ReportType Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reporttype/apex-class-reports-reporttype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reporttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a693d1df8a38ae366cce54fab337b9fcc56629777215abc68d5305ac3f961bbb
products:
  - Salesforce Platform
---

# ReportType Class

Contains the unique API name and display name for the report type.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## ReportType Methods

The following are methods for `ReportType`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of the report type.

-   **[getType()](#gettype)**  


    Returns the unique identifier of the report type.


### getLabel()

Returns the localized display name of the report type.

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getType()

Returns the unique identifier of the report type.

#### Syntax

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

