---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8a00198e9fa519a06ae388bc84a0c2cb74b4728540cd5b6c3225b64af4cccd4
title: RelatedContentItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/relatedcontentitem/apex-class-metadata-relatedcontentitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-relatedcontentitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d92273de0e5b2ddc793bc57dbda3dfc7d3c45599a266ca3c1ba5cd80691c7ac9
products:
  - Salesforce Platform
---

# RelatedContentItem Class

Represents an individual item in the `RelatedContent` list.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “RelatedContentItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[RelatedContentItem Properties](#relatedcontentitem-properties)**  

-   **[RelatedContentItem Methods](#relatedcontentitem-methods)**  


## RelatedContentItem Properties

The following are properties for `RelatedContentItem`.

-   **[layoutItem](#layoutitem)**  


    An individual layout item in the Mobile Cards section.


### layoutItem

An individual layout item in the Mobile Cards section.

#### Signature

`public Metadata.LayoutItem layoutItem {get; set;}`



#### Property Value

Type: [Metadata.LayoutItem](https://developer.salesforce.com/docs/platform/apex-ref/references/layoutitem/apex-class-metadata-layoutitem.md#layoutitem-class)

## RelatedContentItem Methods

The following are methods for `RelatedContentItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.RelatedContentItem`.


### clone()

Makes a duplicate copy of the `Metadata.RelatedContentItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

