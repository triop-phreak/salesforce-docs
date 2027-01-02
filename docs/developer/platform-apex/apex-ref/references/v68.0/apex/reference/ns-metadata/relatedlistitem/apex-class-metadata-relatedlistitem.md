---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da810599a43839113f41776be9590185adcdc399e489c23ae2e87cd8e6af3dc8
title: RelatedListItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/relatedlistitem/apex-class-metadata-relatedlistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-relatedlistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39d9e1b17924132ef09b6914bce88853e53409d55fb6245ee1540576b02107d8
products:
  - Salesforce Platform
---

# RelatedListItem Class

Represents an item in the related list in a page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “RelatedListItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[RelatedListItem Properties](#relatedlistitem-properties)**  

-   **[RelatedListItem Methods](#relatedlistitem-methods)**  


## RelatedListItem Properties

The following are properties for `RelatedListItem`.

-   **[customButtons](#custombuttons)**  


    A list of custom buttons used in the related list.

-   **[excludeButtons](#excludebuttons)**  


    A list of excluded related-list buttons.

-   **[fields](#fields)**  


    A list of fields displayed in the related list. Uses aliases instead of field or API names.

-   **[quickActions](#quickactions)**  


    A list of quick actions used on the related list.

-   **[relatedList](#relatedlist)**  


    The name of the related list.

-   **[sortField](#sortfield)**  


    The name of the field used for sorting.

-   **[sortOrder](#sortorder)**  


    When `sortField` is set, the `sortOrder` property determines the sort order.


### customButtons

A list of custom buttons used in the related list.

#### Signature

`public List<String> customButtons {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

For more information, see “Define Custom Buttons and Links” in the Salesforce online help.

### excludeButtons

A list of excluded related-list buttons.

#### Signature

`public List<String> excludeButtons {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### fields

A list of fields displayed in the related list. Uses aliases instead of field or API names.

#### Signature

`public List<String> fields {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### `quickActions`

A list of quick actions used on the related list.

#### Signature

`public List<String> quickActions {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### relatedList

The name of the related list.

#### Signature

`public String relatedList {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### sortField

The name of the field used for sorting.

#### Signature

`public String sortField {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### sortOrder

When `sortField` is set, the `sortOrder` property determines the sort order.

#### Signature

`public Metadata.SortOrder sortOrder {get; set;}`



#### Property Value

Type: [Metadata.SortOrder](https://developer.salesforce.com/docs/platform/apex-ref/references/sortorder/apex-enum-metadata-sortorder.md#sortorder-enum)

## RelatedListItem Methods

The following are methods for `RelatedListItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.RelatedListItem`.


### clone()

Makes a duplicate copy of the `Metadata.RelatedListItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

