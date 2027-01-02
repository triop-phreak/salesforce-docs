---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a94eee7d8f0acf0fd4f20cda457da294b10c81df61b973352ee4a8784f5323b1
title: LayoutColumn Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/layoutcolumn/apex-class-metadata-layoutcolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-layoutcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f73439b6ddc5062f82dd1aabb34223c392736f86dedea44565ce7a24471fcda
products:
  - Salesforce Platform
---

# LayoutColumn Class

Represents the items in a column within a layout section.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “LayoutColumn” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[LayoutColumn Properties](#layoutcolumn-properties)**  

-   **[LayoutColumn Methods](#layoutcolumn-methods)**  


## LayoutColumn Properties

The following are properties for `LayoutColumn`.

-   **[layoutItems](#layoutitems)**  


    The individual items within a column (ordered from top to bottom).

-   **[reserved](#reserved)**  


    This field is reserved for Salesforce.


### layoutItems

The individual items within a column (ordered from top to bottom).

#### Signature

`public List<Metadata.LayoutItem> layoutItems {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.LayoutItem](https://developer.salesforce.com/docs/platform/apex-ref/references/layoutitem/apex-class-metadata-layoutitem.md#layoutitem-class)>

### reserved

This field is reserved for Salesforce.

#### Signature

`public String reserved {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## LayoutColumn Methods

The following are methods for `LayoutColumn`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.LayoutColumn`.


### clone()

Makes a duplicate copy of the `Metadata.LayoutColumn`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

