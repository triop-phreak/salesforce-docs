---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb5640f00f80a82a389ad0f940f1b34fa1a16be63f7367266f66ca1576314bdc
title: ReportScopeValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportscopevalue/apex-class-reports-reportscopevalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportscopevalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ba2ec8aecec17d58f219964a8589f20e7676b6fd6256c73ab442bcf960b2159
products:
  - Salesforce Platform
---

# ReportScopeValue Class

Contains information about a possible scope value. Scope values depend on the report type. For example, you can set the scope for opportunity reports to `All opportunities`, `My team’s opportunities`, or `My opportunities`.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[ReportScopeValue Methods](#reportscopevalue-methods)**  


## ReportScopeValue Methods

The following are methods for `ReportScopeValue`.

-   **[getAllowsDivision()](#getallowsdivision)**  


    Returns a boolean value that indicates whether you can segment the report by this scope.

-   **[getLabel()](#getlabel)**  


    Returns the display name of the scope of the report.

-   **[getValue()](#getvalue)**  


    Returns the scope value for the report.


### getAllowsDivision()

Returns a boolean value that indicates whether you can segment the report by this scope.

#### Signature

`public Boolean getAllowsDivision()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getLabel()

Returns the display name of the scope of the report.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the scope value for the report.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

