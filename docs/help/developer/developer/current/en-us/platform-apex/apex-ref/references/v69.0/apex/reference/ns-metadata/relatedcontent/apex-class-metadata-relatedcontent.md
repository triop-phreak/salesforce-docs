---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d24f9e888807d08f392566e957969928a940ff76ad248467dcad75bc49365ccb
title: RelatedContent Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/relatedcontent/apex-class-metadata-relatedcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-relatedcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5889ed7d64a8b4e9b530356006ba23a9759f2185132c340b97b0c9664d52d83
products:
  - Salesforce Platform
---

# RelatedContent Class

Represents the Mobile Cards section of the page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “RelatedContent” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[RelatedContent Properties](#relatedcontent-properties)**  

-   **[RelatedContent Methods](#relatedcontent-methods)**  


## RelatedContent Properties

The following are properties for `RelatedContent`.

-   **[relatedContentItems](#relatedcontentitems)**  


    A list of layout items in the Mobile Cards section of the page layout.


### relatedContentItems

A list of layout items in the Mobile Cards section of the page layout.

#### Signature

`public List<Metadata.RelatedContentItem> relatedContentItems {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.RelatedContentItem](https://developer.salesforce.com/docs/platform/apex-ref/references/relatedcontentitem/apex-class-metadata-relatedcontentitem.md#relatedcontentitem-class)>

## RelatedContent Methods

The following are methods for `RelatedContent`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.RelatedContent`.


### clone()

Makes a duplicate copy of the `Metadata.RelatedContent`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

