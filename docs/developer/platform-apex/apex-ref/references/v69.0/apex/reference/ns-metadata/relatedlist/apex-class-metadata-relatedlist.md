---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee60b2ff140fb016b38fc82d3a8873deb00c37cf4c34cb3322cf4adb5fcd384
title: RelatedList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/relatedlist/apex-class-metadata-relatedlist.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-relatedlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6bd04d463a8c54e5f88e566f8d258c11c835489f89ac1d3b851d621fa263f09
products:
  - Salesforce Platform
---

# RelatedList Class

Represents related list custom components on the sidebars of the Salesforce console.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “RelatedList” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[RelatedList Properties](#relatedlist-properties)**  

-   **[RelatedList Methods](#relatedlist-methods)**  


## RelatedList Properties

The following are properties for `RelatedList`.

-   **[hideOnDetail](#hideondetail)**  


    When set to true, the related list is hidden from detail pages where it appears as a component to prevent duplicate information from showing.

-   **[name](#name)**  


    The name of the component as it appears to console users.


### hideOnDetail

When set to true, the related list is hidden from detail pages where it appears as a component to prevent duplicate information from showing.

#### Signature

`public Boolean hideOnDetail {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### name

The name of the component as it appears to console users.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## RelatedList Methods

The following are methods for `RelatedList`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.RelatedList`.


### clone()

Makes a duplicate copy of the `Metadata.RelatedList`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

