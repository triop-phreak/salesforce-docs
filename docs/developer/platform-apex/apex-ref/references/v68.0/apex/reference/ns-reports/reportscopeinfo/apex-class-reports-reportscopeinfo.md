---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f153ce42453987c3ff8cd5e2125881e3b82d05258324e0da40e2bac8d96a1154
title: ReportScopeInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/reportscopeinfo/apex-class-reports-reportscopeinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportscopeinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ea332b0d15623c3418da9896bd99404e8fbf0daacf3d67ab795e86f01f87a3e
products:
  - Salesforce Platform
---

# ReportScopeInfo Class

Contains information about possible scope values that you can choose. Scope values depend on the report type. For example, you can set the scope for opportunity reports to `All opportunities`, `My team’s opportunities`, or `My opportunities`.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[ReportScopeInfo Methods](#reportscopeinfo-methods)**  


## ReportScopeInfo Methods

The following are methods for `ReportScopeInfo`.

-   **[getDefaultValue()](#getdefaultvalue)**  


    Returns the default scope of the data to display in the report.

-   **[getValues()](#getvalues)**  


    Returns a list of scope values specified for the report.


### getDefaultValue()

Returns the default scope of the data to display in the report.

#### Signature

`public String getDefaultValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValues()

Returns a list of scope values specified for the report.

#### Signature

`public List<Reports.ReportScopeValue> getValues()`



#### Return Value

Type: List\<[Reports.ReportScopeValue](https://developer.salesforce.com/docs/platform/apex-ref/references/reportscopevalue/apex-class-reports-reportscopevalue.md#reportscopevalue-class)>

