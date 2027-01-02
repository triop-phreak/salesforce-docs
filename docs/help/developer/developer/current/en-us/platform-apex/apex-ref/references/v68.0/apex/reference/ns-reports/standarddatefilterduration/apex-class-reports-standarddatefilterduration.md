---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 781ffa35588258e24902a1e5492f35de626e18944ac9c09e3745996c1ad5c747
title: StandardDateFilterDuration Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/standarddatefilterduration/apex-class-reports-standarddatefilterduration.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-standarddatefilterduration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5ed2c3cb9434fcbdc15da3cdc999173e0efc9c667fca229924450cca9c27dc2
products:
  - Salesforce Platform
---

# StandardDateFilterDuration Class

Contains information about each standard date filter—also referred to as a relative date filter. It contains the API name and display label of the standard date filter duration as well as the start and end dates.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[StandardDateFilterDuration Methods](#standarddatefilterduration-methods)**  


## StandardDateFilterDuration Methods

The following are methods for `StandardDateFilterDuration`.

-   **[getEndDate()](#getenddate)**  


    Returns the end date of the date filter.

-   **[getLabel()](#getlabel)**  


    Returns the display name of the date filter. Possible values are relative date filters—like `Current FY` and `Current FQ`—and custom date filters.

-   **[getStartDate()](#getstartdate)**  


    Returns the start date of the date filter.

-   **[getValue()](#getvalue)**  


    Returns the API name of the date filter. Possible values are relative date filters—like `THIS_FISCAL_YEAR` and `NEXT_FISCAL_QUARTER`—and custom date filters.


### getEndDate()

Returns the end date of the date filter.

#### Signature

`public String getEndDate()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the display name of the date filter. Possible values are relative date filters—like `Current FY` and `Current FQ`—and custom date filters.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStartDate()

Returns the start date of the date filter.

#### Signature

`public String getStartDate()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the API name of the date filter. Possible values are relative date filters—like `THIS_FISCAL_YEAR` and `NEXT_FISCAL_QUARTER`—and custom date filters.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

