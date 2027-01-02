---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76620cd52de698dba2ae1e80014a80e59e336f25acab3b78bb8cb4cb0f822a38
title: DescribeLayoutRow Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/describelayoutrow/apex-class-quickaction-describelayoutrow.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describelayoutrow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8899cf9205b201054d0c21e7eeaa5a3e7869c9eb189c717cf05ab4ce32431946
products:
  - Salesforce Platform
---

# DescribeLayoutRow Class

Represents a row in a `QuickAction.DescribeLayoutSection`.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

A `QuickAction.DescribeLayoutRow` consists of one or more `QuickAction.DescribeLayoutItem` objects. For each `QuickAction.DescribeLayoutRow`, a `QuickAction.DescribeLayoutItem` refers either to a specific field or to an “empty” `QuickAction.DescribeLayoutItem` (one that contains no `QuickAction.DescribeLayoutComponent` objects). An empty `QuickAction.DescribeLayoutItem` can be returned when a given `QuickAction.DescribeLayoutRow` is sparse (for example, containing more fields on the right column than on the left column).

## DescribeLayoutRow Methods

The following are methods for `DescribeLayoutRow`. All are instance methods.

-   **[getLayoutItems()](#getlayoutitems)**  


    Returns either a specific field or an empty `QuickAction.DescribeLayoutItem` (one that contains no `QuickAction.DescribeLayoutComponent` objects).

-   **[getNumItems()](#getnumitems)**  


    Returns the number of `QuickAction.DescribeLayoutItem`.


### getLayoutItems()

Returns either a specific field or an empty `QuickAction.DescribeLayoutItem` (one that contains no `QuickAction.DescribeLayoutComponent` objects).

#### Signature

`public List<QuickAction.DescribeLayoutItem> getLayoutItems()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeLayoutItem](https://developer.salesforce.com/docs/platform/apex-ref/references/describelayoutitem/apex-class-quickaction-describelayoutitem.md#describelayoutitem-class)>

### getNumItems()

Returns the number of `QuickAction.DescribeLayoutItem`.

#### Signature

`public Integer getNumItems()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

