---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c47a2bf2bc8957f3426d8e52edc60117dc4da01057f75f25e834d0d2f02c73af
title: SortColumn Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/sortcolumn/apex-class-reports-sortcolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-sortcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df211b2e17a46ce725a42d9f6a37723054eee3cd00ea197abe356de40b7941f3
products:
  - Salesforce Platform
---

# SortColumn Class

Contains information about the sort column used in the report.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[SortColumn Methods](#sortcolumn-methods)**  


## SortColumn Methods

The following are methods for `SortColumn`.

-   **[getSortColumn()](#getsortcolumn)**  


    Returns the column used to sort the records in the report.

-   **[getSortOrder()](#getsortorder)**  


    Returns the the sort order— ascending or descending—for the sort column.

-   **[setSortColumn(sortColumn)](#setsortcolumnsortcolumn)**  


    Sets the column used to sort the records in the report.

-   **[setSortOrder(SortOrder)](#setsortordersortorder)**  


    Sets the sort order— ascending or descending—for the sort column.


### getSortColumn()

Returns the column used to sort the records in the report.

#### Signature

`public String getSortColumn()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSortOrder()

Returns the the sort order— ascending or descending—for the sort column.

#### Signature

`public Reports.ColumnSortOrder getSortOrder()`



#### Return Value

Type: [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md#columnsortorder-enum)

### setSortColumn(sortColumn)

Sets the column used to sort the records in the report.

#### Signature

`public void setSortColumn(String sortColumn)`



#### Parameters

-   **_sortColumn_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setSortOrder(SortOrder)

Sets the sort order— ascending or descending—for the sort column.

#### Signature

`public void setSortOrder(Reports.ColumnSortOrder sortOrder)`



#### Parameters

-   **_sortOrder_**:

    Type: [Reports.ColumnSortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/columnsortorder/apex-enum-reports-columnsortorder.md#columnsortorder-enum)


#### Return Value

Type: void

