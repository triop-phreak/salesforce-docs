---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32184fd39e4bee2327faed7ebde5bff2c375f9ab667b3e7e966f27d058ab8db6
title: PlatformActionList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/platformactionlist/apex-class-metadata-platformactionlist.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-platformactionlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 460d61a56b15f2af31080cf1286a1bc4b917671cff201b92dc7b5e9a01c02055
products:
  - Salesforce Platform
---

# PlatformActionList Class

Represents the list of actions, and their order, that display in the Salesforce mobile action bar for the layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “PlatformActionList” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[PlatformActionList Properties](#platformactionlist-properties)**  

-   **[PlatformActionList Methods](#platformactionlist-methods)**  


## PlatformActionList Properties

The following are properties for `PlatformActionList`.

-   **[actionListContext](#actionlistcontext)**  


    The context of the action list.

-   **[platformActionListItems](#platformactionlistitems)**  


    The actions in the platform action list.

-   **[relatedSourceEntity](#relatedsourceentity)**  


    When the `actionListContext` property is “RelatedList” or” “RelatedListRecord”, this field represents the API name of the related list to which the action belongs.


### actionListContext

The context of the action list.

#### Signature

`public Metadata.PlatformActionListContextEnum actionListContext {get; set;}`



#### Property Value

Type: [Metadata.PlatformActionListContextEnum](https://developer.salesforce.com/docs/platform/apex-ref/references/platformactionlistcontextenum/apex-enum-metadata-platformactionlistcontextenum.md#platformactionlistcontextenum-enum)

### platformActionListItems

The actions in the platform action list.

#### Signature

`public List<Metadata.PlatformActionListItem> platformActionListItems {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.PlatformActionListItem](https://developer.salesforce.com/docs/platform/apex-ref/references/platformactionlistitem/apex-class-metadata-platformactionlistitem.md#platformactionlistitem-class)>

### relatedSourceEntity

When the `actionListContext` property is “RelatedList” or” “RelatedListRecord”, this field represents the API name of the related list to which the action belongs.

#### Signature

`public String relatedSourceEntity {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## PlatformActionList Methods

The following are methods for `PlatformActionList`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.PlatformActionList`.


### clone()

Makes a duplicate copy of the `Metadata.PlatformActionList`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

