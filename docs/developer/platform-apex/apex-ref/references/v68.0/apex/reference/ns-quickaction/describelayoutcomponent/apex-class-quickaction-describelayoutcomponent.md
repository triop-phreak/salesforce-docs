---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b911079664c90ea43b5a8f224dd6977fb63702fb4036806d921ae3c4543b380c
title: DescribeLayoutComponent Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-quickaction/describelayoutcomponent/apex-class-quickaction-describelayoutcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describelayoutcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e04bcaa505cf1502a200639f4792e720f0793be53004ae531e5228db678e1790
products:
  - Salesforce Platform
---

# DescribeLayoutComponent Class

Represents the smallest unit in a layout—a field or a separator.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## DescribeLayoutComponent Methods

The following are methods for `DescribeLayoutComponent`. All are instance methods.

-   **[getDisplayLines()](#getdisplaylines)**  


    Returns the vertical lines displayed for a field. Applies to `textarea` and multi-select picklist fields.

-   **[getTabOrder()](#gettaborder)**  


    Returns the tab order for the item in the row.

-   **[getType()](#gettype)**  


    Returns the name of the `QuickAction.DescribeLayoutComponent` type for this component.

-   **[getValue()](#getvalue)**  


    Returns the name of the field if the type for `QuickAction.DescribeLayoutComponent` is `textarea`.


### getDisplayLines()

Returns the vertical lines displayed for a field. Applies to `textarea` and multi-select picklist fields.

#### Signature

`public Integer getDisplayLines()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getTabOrder()

Returns the tab order for the item in the row.

#### Signature

`public Integer getTabOrder()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getType()

Returns the name of the `QuickAction.DescribeLayoutComponent` type for this component.

#### Signature

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the name of the field if the type for `QuickAction.DescribeLayoutComponent` is `textarea`.

#### Signature

`public String getValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

