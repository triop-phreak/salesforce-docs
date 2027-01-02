---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62dd1e17ba08df53fe43614f240982abd658473ee32c94a4404798d95d4cb7b7
title: FeedLayoutFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/feedlayoutfilter/apex-class-metadata-feedlayoutfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-feedlayoutfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 101f12b762441a97705cbef37bac041d9361a9210c5176d165c26ef480f3b855
products:
  - Salesforce Platform
---

# FeedLayoutFilter Class

Represents a feed filter option in the feed view of a feed-based page layout. A filter can have only `standardFilter` or `feedItemType` set.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “FeedLayoutFilter” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[FeedLayoutFilter Properties](#feedlayoutfilter-properties)**  

-   **[FeedLayoutFilter Methods](#feedlayoutfilter-methods)**  


## FeedLayoutFilter Properties

The following are properties for `FeedLayoutFilter`.

-   **[feedFilterName](#feedfiltername)**  


    The name of a `CustomFeedFilter` component. Names are prefixed with the name of the parent object. For example, `Case.MyCustomFeedFilter`.

-   **[feedFilterType](#feedfiltertype)**  


    The type of filter.

-   **[feedItemType](#feeditemtype)**  


    The type of feed item to display.


### feedFilterName

The name of a `CustomFeedFilter` component. Names are prefixed with the name of the parent object. For example, `Case.MyCustomFeedFilter`.

#### Signature

`public String feedFilterName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### feedFilterType

The type of filter.

#### Signature

`public Metadata.FeedLayoutFilterType feedFilterType {get; set;}`



#### Property Value

Type: [FeedLayoutFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayoutfiltertype/apex-enum-metadata-feedlayoutfiltertype.md#feedlayoutfiltertype-enum)

### feedItemType

The type of feed item to display.

#### Signature

`public Metadata.FeedItemTypeEnum feedItemType {get; set;}`



#### Property Value

Type: [FeedItemTypeEnum Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/feeditemtypeenum/apex-enum-metadata-feeditemtypeenum.md#feeditemtypeenum-enum)

## FeedLayoutFilter Methods

The following are methods for `FeedLayoutFilter`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.FeedLayoutFilter`.


### clone()

Makes a duplicate copy of the `Metadata.FeedLayoutFilter`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

