---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d657118475d434a9b52a567a6e98674c553a3c2cef3dd6aae1b66651fdef05c
title: StandardDateFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/standarddatefilter/apex-class-reports-standarddatefilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-standarddatefilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a06e12b682cbe095649840d46cb70a20ba117dfea1767e0799ba2c1b4e040301
products:
  - Salesforce Platform
---

# StandardDateFilter Class

Contains information about standard date filter available in the report—for example, the API name, start date, and end date of the standard date filter duration as well as the API name of the date field on which the filter is placed.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[StandardDateFilter Methods](#standarddatefilter-methods)**  


## StandardDateFilter Methods

The following are methods for `StandardDateFilter`.

-   **[getColumn()](#getcolumn)**  


    Returns the API name of the standard date filter column.

-   **[getDurationValue()](#getdurationvalue)**  


    Returns duration information about a standard date filter, such as start date, end date, and display name and API name of the date filter.

-   **[getEndDate()](#getenddate)**  


    Returns the end date of the standard date filter.

-   **[getStartDate()](#getstartdate)**  


    Returns the start date for the standard date filter.

-   **[setColumn(standardDateFilterColumnName)](#setcolumnstandarddatefiltercolumnname)**  


    Sets the API name of the standard date filter column.

-   **[setDurationValue(durationName)](#setdurationvaluedurationname)**  


    Sets the API name of the standard date filter.

-   **[setEndDate(endDate)](#setenddateenddate)**  


    Sets the end date for the standard date filter.

-   **[setStartDate(startDate)](#setstartdatestartdate)**  


    Sets the start date for the standard date filter.


### getColumn()

Returns the API name of the standard date filter column.

#### Signature

`public String getColumn()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDurationValue()

Returns duration information about a standard date filter, such as start date, end date, and display name and API name of the date filter.

#### Signature

`public String getDurationValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getEndDate()

Returns the end date of the standard date filter.

#### Signature

`public String getEndDate()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getStartDate()

Returns the start date for the standard date filter.

#### Signature

`public String getStartDate()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setColumn(standardDateFilterColumnName)

Sets the API name of the standard date filter column.

#### Signature

`public void setColumn(String standardDateFilterColumnName)`



#### Parameters

-   **_standardDateFilterColumnName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setDurationValue(durationName)

Sets the API name of the standard date filter.

#### Signature

`public void setDurationValue(String durationName)`



#### Parameters

-   **_durationName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setEndDate(endDate)

Sets the end date for the standard date filter.

#### Signature

`public void setEndDate(String endDate)`



#### Parameters

-   **_endDate_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setStartDate(startDate)

Sets the start date for the standard date filter.

#### Signature

`public void setStartDate(String startDate)`



#### Parameters

-   **_startDate_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

