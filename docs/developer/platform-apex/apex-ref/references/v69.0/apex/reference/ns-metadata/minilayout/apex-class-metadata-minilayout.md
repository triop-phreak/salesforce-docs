---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d8489bd7525ed7201f52432cb648c87d9a105eaf662c9efe08d20ec1be76e35
title: MiniLayout Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/minilayout/apex-class-metadata-minilayout.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-minilayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4abc6f9b33279f05fcc25a108c68a61a3ef28952803eeee7cbb62bb39c9d922
products:
  - Salesforce Platform
---

# MiniLayout Class

Represents a mini view of a record in the Console tab, hover details, and event overlays.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “MiniLayout” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[MiniLayout Properties](#minilayout-properties)**  

-   **[MiniLayout Methods](#minilayout-methods)**  


## MiniLayout Properties

The following are properties for `MiniLayout`.

-   **[fields](#fields)**  


    The fields for the mini-layout, listed in the order they appear in the UI. Fields that appear in the mini-layout must appear in the main layout.

-   **[relatedLists](#relatedlists)**  


    The mini related lists, listed in the order they appear in the UI. You cannot set sorting on mini related lists. Fields that appear in the mini related lists must appear in the main layout.


### fields

The fields for the mini-layout, listed in the order they appear in the UI. Fields that appear in the mini-layout must appear in the main layout.

#### Signature

`public List<String> fields {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### relatedLists

The mini related lists, listed in the order they appear in the UI. You cannot set sorting on mini related lists. Fields that appear in the mini related lists must appear in the main layout.

#### Signature

`public List<Metadata.RelatedListItem> relatedLists {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.RelatedListItem](https://developer.salesforce.com/docs/platform/apex-ref/references/relatedlistitem/apex-class-metadata-relatedlistitem.md#relatedlistitem-class)>

## MiniLayout Methods

The following are methods for `MiniLayout`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.MiniLayout`.


### clone()

Makes a duplicate copy of the `Metadata.MiniLayout`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

