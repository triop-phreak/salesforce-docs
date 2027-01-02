---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cc9397a4766ff5598e2c7ac857dcbcf9275e48b1dfc65def424d3b476f501d7
title: DescribeLayoutSection Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/describelayoutsection/apex-class-quickaction-describelayoutsection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describelayoutsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fc1373eef7398b8a1f54d05e4d938cf7143e2843d5ba87f3663bde64fcaa75a
products:
  - Salesforce Platform
---

# DescribeLayoutSection Class

Represents a section of a layout and consists of one or more columns and one or more rows (an array of `QuickAction.DescribeLayoutRow`).

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## DescribeLayoutSection Properties

The following are properties for `DescribeLayoutSection`.

### collapsed

The current view of the record details section: collapsed (`true`) or expanded (`false`).

#### Signature

`public Boolean collapsed {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### layoutsectionid

The unique ID of the record details section in the layout.

#### Signature

`public Id layoutsectionid {get; set;}`



#### Property Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

## DescribeLayoutSection Methods

The following are methods for `DescribeLayoutSection`.

-   **[getColumns()](#getcolumns)**  


    Returns the number of columns in the `QuickAction.DescribeLayoutSection`.

-   **[getHeading()](#getheading)**  


    The heading text (label) for the `QuickAction.DescribeLayoutSection`.

-   **[getLayoutRows()](#getlayoutrows)**  


    Returns an array of one or more `QuickAction.DescribeLayoutRow` objects.

-   **[getLayoutSectionId()](#getlayoutsectionid)**  


    Returns the ID of the record details section in the layout.

-   **[getParentLayoutId()](#getparentlayoutid)**  


    Returns the ID of the layout upon which this `DescribeLayoutSection` resides.

-   **[getRows()](#getrows)**  


    Returns the number of rows in the `QuickAction.DescribeLayoutSection`.

-   **[isCollapsed()](#iscollapsed)**  


    Indicates whether the record details section is collapsed (`true`) or expanded (`false`). If you build your own app, you can use this method to see whether the current user collapsed a section, and respect that preference in your own UI.

-   **[isUseCollapsibleSection()](#isusecollapsiblesection)**  


    Indicates whether the `QuickAction.DescribeLayoutSection` is a collapsible section (`true`) or not (`false`).

-   **[isUseHeading()](#isuseheading)**  


    Indicates whether to use the `heading` (`true`) or not (`false`).


### getColumns()

Returns the number of columns in the `QuickAction.DescribeLayoutSection`.

#### Signature

`public Integer getColumns()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getHeading()

The heading text (label) for the `QuickAction.DescribeLayoutSection`.

#### Signature

`public String getHeading()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLayoutRows()

Returns an array of one or more `QuickAction.DescribeLayoutRow` objects.

#### Signature

`public List<QuickAction.DescribeLayoutRow> getLayoutRows()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeLayoutRow](https://developer.salesforce.com/docs/platform/apex-ref/references/describelayoutrow/apex-class-quickaction-describelayoutrow.md#describelayoutrow-class)>

### getLayoutSectionId()

Returns the ID of the record details section in the layout.

#### Signature

`public Id getLayoutSectionId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getParentLayoutId()

Returns the ID of the layout upon which this `DescribeLayoutSection` resides.

#### Signature

`public Id getParentLayoutId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getRows()

Returns the number of rows in the `QuickAction.DescribeLayoutSection`.

#### Signature

`public Integer getRows()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### isCollapsed()

Indicates whether the record details section is collapsed (`true`) or expanded (`false`). If you build your own app, you can use this method to see whether the current user collapsed a section, and respect that preference in your own UI.

#### Signature

`public Boolean isCollapsed()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isUseCollapsibleSection()

Indicates whether the `QuickAction.DescribeLayoutSection` is a collapsible section (`true`) or not (`false`).

#### Signature

`public Boolean isUseCollapsibleSection()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isUseHeading()

Indicates whether to use the `heading` (`true`) or not (`false`).

#### Signature

`public Boolean isUseHeading()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

