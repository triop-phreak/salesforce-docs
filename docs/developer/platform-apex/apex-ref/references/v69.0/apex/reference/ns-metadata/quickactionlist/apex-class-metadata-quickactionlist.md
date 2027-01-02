---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 802b45159ffcd874df61e4f171e3e3beb94d83008c2d64b0d6e625a1fabd8036
title: QuickActionList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/quickactionlist/apex-class-metadata-quickactionlist.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-quickactionlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15dca1f562e874ff846c101f3c3b88b7b024d63fddbce50b804f7896f0097cad
products:
  - Salesforce Platform
---

# QuickActionList Class

Represents the list of actions associated with the page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “QuickActionList” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[QuickActionList Properties](#quickactionlist-properties)**  

-   **[QuickActionList Methods](#quickactionlist-methods)**  


## QuickActionList Properties

The following are properties for `QuickActionList`.

-   **[quickActionListItems](#quickactionlistitems)**  


    List of `QuickActionList` objects.


### quickActionListItems

List of `QuickActionList` objects.

#### Signature

`public List<Metadata.QuickActionListItem> quickActionListItems {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.QuickActionListItem](https://developer.salesforce.com/docs/platform/apex-ref/references/quickactionlistitem/apex-class-metadata-quickactionlistitem.md#quickactionlistitem-class)>

## QuickActionList Methods

The following are methods for `QuickActionList`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.QuickActionList`.


### clone()

Makes a duplicate copy of the `Metadata.QuickActionList`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

