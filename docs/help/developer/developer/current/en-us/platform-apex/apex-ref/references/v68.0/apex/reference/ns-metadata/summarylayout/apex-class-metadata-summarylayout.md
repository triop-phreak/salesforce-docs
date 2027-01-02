---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47ddbcfc0bde7ce58ef0013cb2807f7a746eb73cd195191e2edf41902eb7a660
title: SummaryLayout Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/summarylayout/apex-class-metadata-summarylayout.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-summarylayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e329330fe2c9591da48d68cee34b2cdce24eec9a1bdac9dca3cf2f428fb7f68e
products:
  - Salesforce Platform
---

# SummaryLayout Class

Controls the appearance of the highlights panel, which summarizes key fields in a grid at the top of a page layout, when Case Feed is enabled.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “SummaryLayout” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[SummaryLayout Properties](#summarylayout-properties)**  

-   **[SummaryLayout Methods](#summarylayout-methods)**  


## SummaryLayout Properties

The following are properties for `SummaryLayout`.

-   **[masterLabel](#masterlabel)**  


    The name of the layout label.

-   **[sizeX](#sizex)**  


    Number of columns in the highlights pane, between 1 and 4 (inclusive).

-   **[sizeY](#sizey)**  


    Number of rows in each column, either 1 or 2.

-   **[sizeZ](#sizez)**  


    If provided, the setting is not visible to users.

-   **[summaryLayoutItems](#summarylayoutitems)**  


    Controls the appearance of an individual field and its column and row position within the highlights panel grid, when Case Feed is enabled. At least one is required.

-   **[summaryLayoutStyle](#summarylayoutstyle)**  


    Specifies the panel style.


### masterLabel

The name of the layout label.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

#### Signature

`public String masterLabel {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### sizeX

Number of columns in the highlights pane, between 1 and 4 (inclusive).

#### Signature

`public Integer sizeX {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### sizeY

Number of rows in each column, either 1 or 2.

#### Signature

`public Integer sizeY {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### sizeZ

If provided, the setting is not visible to users.

#### Signature

`public Integer sizeZ {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### summaryLayoutItems

Controls the appearance of an individual field and its column and row position within the highlights panel grid, when Case Feed is enabled. At least one is required.

#### Signature

`public List<Metadata.SummaryLayoutItem> summaryLayoutItems {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.SummaryLayoutItem](https://developer.salesforce.com/docs/platform/apex-ref/references/summarylayoutitem/apex-class-metadata-summarylayoutitem.md#summarylayoutitem-class)>

### summaryLayoutStyle

Specifies the panel style.

#### Signature

`public Metadata.SummaryLayoutStyleEnum summaryLayoutStyle {get; set;}`



#### Property Value

Type: [Metadata.SummaryLayoutStyleEnum](https://developer.salesforce.com/docs/platform/apex-ref/references/summarylayoutstyleenum/apex-enum-metadata-summarylayoutstyleenum.md#summarylayoutstyleenum-enum)

## SummaryLayout Methods

The following are methods for `SummaryLayout`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.SummaryLayout`.


### clone()

Makes a duplicate copy of the `Metadata.SummaryLayout`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

