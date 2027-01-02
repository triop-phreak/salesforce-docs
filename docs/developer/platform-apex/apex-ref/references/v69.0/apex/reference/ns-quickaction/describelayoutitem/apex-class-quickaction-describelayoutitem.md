---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6896a7e3f867b7aeb348312995f789e33770cf91c29a026849b3a0e169aa11d
title: DescribeLayoutItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/describelayoutitem/apex-class-quickaction-describelayoutitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describelayoutitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a4415380b77448988665d028835a1b039247d922028fd093e232d933e67aac3
products:
  - Salesforce Platform
---

# DescribeLayoutItem Class

Represents an individual item in a `QuickAction.DescribeLayoutRow`.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

For most fields on a layout, there is only one component per layout item. However, in a display-only view, the `QuickAction.DescribeLayoutItem` might be a composite of the individual fields (for example, an address can consist of street, city, state, country, and postal code data). On the corresponding edit view, each component of the address field would be split up into separate `QuickAction.DescribeLayoutItem`s.

## DescribeLayoutItem Methods

The following are methods for `DescribeLayoutItem`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the label text for this item.

-   **[getLayoutComponents()](#getlayoutcomponents)**  


    Returns a list of `QuickAction.DescribeLayoutComponents` for this item.

-   **[isEditableForNew()](#iseditablefornew)**  


    Indicates whether this item can be edited for new (`true`) or not (`false`).

-   **[isEditableForUpdate()](#iseditableforupdate)**  


    Indicates whether this item can be edited for update(`true`) or not (`false`).

-   **[isPlaceholder()](#isplaceholder)**  


    Indicates whether this item is a placeholder (`true`) or not (`false`). If `true`, then this item is blank.

-   **[isRequired()](#isrequired)**  


    Indicates whether this item is required (`true`) or not (`false`).


### getLabel()

Returns the label text for this item.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLayoutComponents()

Returns a list of `QuickAction.DescribeLayoutComponents` for this item.

#### Signature

`public List<QuickAction.DescribeLayoutComponent> getLayoutComponents()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeLayoutComponent](https://developer.salesforce.com/docs/platform/apex-ref/references/describelayoutcomponent/apex-class-quickaction-describelayoutcomponent.md#describelayoutcomponent-class)>

### isEditableForNew()

Indicates whether this item can be edited for new (`true`) or not (`false`).

#### Signature

`public Boolean isEditableForNew()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isEditableForUpdate()

Indicates whether this item can be edited for update(`true`) or not (`false`).

#### Signature

`public Boolean isEditableForUpdate()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isPlaceholder()

Indicates whether this item is a placeholder (`true`) or not (`false`). If `true`, then this item is blank.

#### Signature

`public Boolean isPlaceholder()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isRequired()

Indicates whether this item is required (`true`) or not (`false`).

#### Signature

`public Boolean isRequired()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

This is useful if, for example, you want to render required fields in a contrasting color.

