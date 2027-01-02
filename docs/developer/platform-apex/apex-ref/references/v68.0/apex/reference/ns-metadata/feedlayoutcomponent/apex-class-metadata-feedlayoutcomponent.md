---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b045b4b76a8eb67ec4ff1c6d19d51287d6627c4a1ae3e2cb7e31249c1519bc3
title: FeedLayoutComponent Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/feedlayoutcomponent/apex-class-metadata-feedlayoutcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-feedlayoutcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e57a9194109b820b622f3f824bd02d9fdaadddafee23bc6fa11653364c69792
products:
  - Salesforce Platform
---

# FeedLayoutComponent Class

Represents a component in the feed view of a feed-based page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “FeedLayoutComponent” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[FeedLayoutComponent Properties](#feedlayoutcomponent-properties)**  

-   **[FeedLayoutComponent Methods](#feedlayoutcomponent-methods)**  


## FeedLayoutComponent Properties

The following are properties for `FeedLayoutComponent`.

See `FeedLayoutComponent` in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*

-   **[componentType](#componenttype)**  


    Represents a component in the feed view of a feed-based page layout. The type of component is required.

-   **[height](#height)**  


    The height, in pixels, of the component. Doesn’t apply to `standardComponents`

-   **[page_x](#page_x)**  


    The name of the Visualforce page used as a custom component.


### componentType

Represents a component in the feed view of a feed-based page layout. The type of component is required.

#### Signature

`public Metadata.FeedLayoutComponentType componentType {get; set;}`



#### Property Value

Type: [Metadata.FeedLayoutComponentType](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayoutcomponenttype/apex-enum-metadata-feedlayoutcomponenttype.md#feedlayoutcomponenttype-enum)

### height

The height, in pixels, of the component. Doesn’t apply to `standardComponents`

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### page_x

The name of the Visualforce page used as a custom component.

#### Signature

`public String page_x {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## FeedLayoutComponent Methods

The following are methods for `FeedLayoutComponent`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.FeedLayoutComponent`.


### clone()

Makes a duplicate copy of the `Metadata.FeedLayoutComponent`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

