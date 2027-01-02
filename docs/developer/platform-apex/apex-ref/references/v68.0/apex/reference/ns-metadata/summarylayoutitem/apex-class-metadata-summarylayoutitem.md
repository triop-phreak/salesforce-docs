---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0901310820aa0e64e1e6ad309cf699b3930a8b8a8f47e387ff6634c26aee251
title: SummaryLayoutItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/summarylayoutitem/apex-class-metadata-summarylayoutitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-summarylayoutitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfd39e312c1750ca56b601795255e021b26ac8f25a881f3ac41c3cdda43afe6b
products:
  - Salesforce Platform
---

# SummaryLayoutItem Class

Controls the appearance of an individual field and its column and row position within the highlights panel grid, when Case Feed is enabled. You can have two fields per each grid in a highlights panel.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “SummaryLayoutItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[SummaryLayoutItem Properties](#summarylayoutitem-properties)**  

-   **[SummaryLayoutItem Methods](#summarylayoutitem-methods)**  


## SummaryLayoutItem Properties

The following are properties for `SummaryLayoutItem`.

-   **[customLink](#customlink)**  


    The custom link reference.

-   **[field](#field)**  


    The field name reference, relative to the page layout. Must be a standard or custom field that also exists on the detail page.

-   **[posX](#posx)**  


    The item's column position in the highlights panel grid. Must be within the range of `sizeX`.

-   **[posY](#posy)**  


    The item's row position in the highlights panel grid. Must be within the range of `sizeY`.

-   **[posZ](#posz)**  


    Reserved for future use. If provided, the setting is not visible to users.


### customLink

The custom link reference.

#### Signature

`public String customLink {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### field

The field name reference, relative to the page layout. Must be a standard or custom field that also exists on the detail page.

#### Signature

`public String field {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### posX

The item's column position in the highlights panel grid. Must be within the range of `sizeX`.

#### Signature

`public Integer posX {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### posY

The item's row position in the highlights panel grid. Must be within the range of `sizeY`.

#### Signature

`public Integer posY {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### posZ

Reserved for future use. If provided, the setting is not visible to users.

#### Signature

`public Integer posZ {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## SummaryLayoutItem Methods

The following are methods for `SummaryLayoutItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.SummaryLayoutItem`.


### clone()

Makes a duplicate copy of the `Metadata.SummaryLayoutItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

