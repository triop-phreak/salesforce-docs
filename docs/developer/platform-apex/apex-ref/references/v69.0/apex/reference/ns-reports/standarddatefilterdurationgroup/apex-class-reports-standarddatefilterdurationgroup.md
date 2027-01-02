---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e296def73cfd8736232852dc5330b546fa35bdb89773d13e62539cd6ed5a655
title: StandardDateFilterDurationGroup Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/standarddatefilterdurationgroup/apex-class-reports-standarddatefilterdurationgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-standarddatefilterdurationgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e1d6534b17a00282525524eafa8586bf91a606eb0158d13d8dad7ba1f93aa6b
products:
  - Salesforce Platform
---

# StandardDateFilterDurationGroup Class

Contains information about the standard date filter groupings, such as the grouping display label and all standard date filters that fall under the grouping. Groupings include `Calendar Year`, `Calendar Quarter`, `Calendar Month`, `Calendar Week`, `Fiscal Year`, `Fiscal Quarter`, `Day`, and custom values based on user-defined date ranges.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[StandardDateFilterDurationGroup Methods](#standarddatefilterdurationgroup-methods)**  


## StandardDateFilterDurationGroup Methods

The following are methods for `StandardDateFilterDurationGroup`.

-   **[getLabel()](#getlabel)**  


    Returns the display label for the standard date filter grouping.

-   **[getStandardDateFilterDurations()](#getstandarddatefilterdurations)**  


    Returns the standard date filter groupings.


### getLabel()

Returns the display label for the standard date filter grouping.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStandardDateFilterDurations()

Returns the standard date filter groupings.

#### Signature

`public List<Reports.StandardDateFilterDuration> getStandardDateFilterDurations()`



#### Return Value

Type: List\<[Reports.StandardDateFilterDuration](https://developer.salesforce.com/docs/platform/apex-ref/references/standarddatefilterduration/apex-class-reports-standarddatefilterduration.md#standarddatefilterduration-class)>

For example, a standard filter date grouping might look like this:


```apex
Reports.StandardDateFilterDuration[endDate=2015-12-31, label=Current FY, startDate=2015-01-01, value=THIS_FISCAL_YEAR],                                 
Reports.StandardDateFilterDuration[endDate=2014-12-31, label=Previous FY, startDate=2014-01-01, value=LAST_FISCAL_YEAR],                                 
Reports.StandardDateFilterDuration[endDate=2014-12-31, label=Previous 2 FY, startDate=2013-01-01, value=LAST_N_FISCAL_YEARS:2]
```

