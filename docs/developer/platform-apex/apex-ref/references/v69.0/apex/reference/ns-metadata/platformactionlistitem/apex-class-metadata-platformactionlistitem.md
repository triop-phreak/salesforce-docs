---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecb1fd6c7dd67a3fadf172ce32940580bb7e89bcc5f4e0e9cead56fd5233ebb1
title: PlatformActionListItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/platformactionlistitem/apex-class-metadata-platformactionlistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-platformactionlistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98984851815c0ae50891dd5ad1a5227614852b6d54b97aa3052115cd04e10bde
products:
  - Salesforce Platform
---

# PlatformActionListItem Class

Represents an action in the platform action list for a layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “PlatformActionListItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[PlatformActionListItem Properties](#platformactionlistitem-properties)**  

-   **[PlatformActionListItem Methods](#platformactionlistitem-methods)**  


## PlatformActionListItem Properties

The following are properties for `PlatformActionListItem`.

-   **[actionName](#actionname)**  


    The API name for the action in the list.

-   **[actionType](#actiontype)**  


    The type of action.

-   **[sortOrder](#sortorder)**  


    The placement of the action in the list.

-   **[subtype](#subtype)**  


    The subtype of the action.


### actionName

The API name for the action in the list.

#### Signature

`public String actionName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### actionType

The type of action.

#### Signature

`public Metadata.PlatformActionTypeEnum actionType {get; set;}`



#### Property Value

Type: [Metadata.PlatformActionTypeEnum](https://developer.salesforce.com/docs/platform/apex-ref/references/platformactiontypeenum/apex-enum-metadata-platformactiontypeenum.md#platformactiontypeenum-enum)

### sortOrder

The placement of the action in the list.

#### Signature

`public Integer sortOrder {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### subtype

The subtype of the action.

#### Signature

`public String subtype {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## PlatformActionListItem Methods

The following are methods for `PlatformActionListItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.PlatformActionListItem`.


### clone()

Makes a duplicate copy of the `Metadata.PlatformActionListItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

