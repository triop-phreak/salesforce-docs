---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6214b564dab192d4d4ceeb4044ccb6792959f2204f37034bd3558892796abb9
title: GroupingInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/groupinginfo/apex-class-reports-groupinginfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-groupinginfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 421be0f6df0d4cff720fc2d73df8b236ac651f52832b1aa3f4878866e098fffc
products:
  - Salesforce Platform
---

# GroupingInfo Class

Contains methods for describing fields that are used for grouping.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## GroupingInfo Methods

The following are methods for `GroupingInfo`. All are instance methods.

-   **[getName()](#getname)**  


    Returns the unique API name of the field or bucket field that is used for row or column grouping.

-   **[getSortOrder()](#getsortorder)**  


    Returns the order that is used to sort data in a row or column grouping (`ASCENDING` or `DESCENDING`).

-   **[getDateGranularity()](#getdategranularity)**  


    Returns the date interval that is used for row or column grouping.

-   **[getSortAggregate()](#getsortaggregate)**  


    Returns the summary field that is used to sort data within a grouping in a summary report. The value is null when data within a grouping is not sorted by a summary field.


### getName()

Returns the unique API name of the field or bucket field that is used for row or column grouping.

#### Syntax

`public String getName()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSortOrder()

Returns the order that is used to sort data in a row or column grouping (`ASCENDING` or `DESCENDING`).

#### Syntax

`public Reports.ColumnSortOrder getSortOrder()`

#### Return Value

Type: [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md)

### getDateGranularity()

Returns the date interval that is used for row or column grouping.

#### Syntax

`public Reports.DateGranularity getDateGranularity()`

#### Return Value

Type: [Reports.DateGranularity](https://developer.salesforce.com/docs/platform/apex-ref/references/dategranularity/apex-enum-reports-dategranularity.md)

### getSortAggregate()

Returns the summary field that is used to sort data within a grouping in a summary report. The value is null when data within a grouping is not sorted by a summary field.

#### Syntax

`public String getSortAggregate()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

