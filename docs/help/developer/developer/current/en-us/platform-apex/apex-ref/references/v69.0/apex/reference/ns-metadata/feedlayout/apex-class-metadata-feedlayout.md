---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f5affec6c77e64b5375e665b739246d6999ecdc32d97fce9beb4c9f98347dcc
title: FeedLayout Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/feedlayout/apex-class-metadata-feedlayout.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-feedlayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d804e833ae643d898ee37d29ce31f989174e5339f2f05166cee05b5de71e4d2
products:
  - Salesforce Platform
---

# FeedLayout Class

Represents the values that define the feed view of a feed-based page layout. Feed-based layouts are available on Account, Case, Contact, Lead, Opportunity, custom, and external objects. They include a feed view and a detail view.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “FeedLayout” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[FeedLayout Properties](#feedlayout-properties)**  

-   **[FeedLayout Methods](#feedlayout-methods)**  


## FeedLayout Properties

The following are properties for `FeedLayout`.

-   **[autocollapsePublisher](#autocollapsepublisher)**  


    Specifies whether the publisher is collapsed when the page loads (true) or not (false).

-   **[compactFeed](#compactfeed)**  


    Specifies whether the feed-based page layout uses a compact feed (true) or not (false). If set to true, feed items on the page are collapsed by default, and the feed view has an updated design.

-   **[feedFilterPosition](#feedfilterposition)**  


    Indicates where the feed filters list is included in the layout.

-   **[feedFilters](#feedfilters)**  


    The individual filters displayed in the feed filters list.

-   **[fullWidthFeed](#fullwidthfeed)**  


    Specifies whether the feed expands horizontally to take up all available space on the page (`true`) or not (`false`).

-   **[hideSidebar](#hidesidebar)**  


    Specifies whether the sidebar is hidden (`true`) or not (`false`).

-   **[highlightExternalFeedItems](#highlightexternalfeeditems)**  


    Controls whether to highlight external feed items (true) or not (false).

-   **[leftComponents](#leftcomponents)**  


    The individual components displayed in the left column of the feed view.

-   **[rightComponents](#rightcomponents)**  


    Lists the individual components displayed in the right column of the feed view.

-   **[useInlineFiltersInConsole](#useinlinefiltersinconsole)**  


    Indicates whether to use inline filters in the Salesforce console.


### autocollapsePublisher

Specifies whether the publisher is collapsed when the page loads (true) or not (false).

#### Signature

`public Boolean autocollapsePublisher {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### compactFeed

Specifies whether the feed-based page layout uses a compact feed (true) or not (false). If set to true, feed items on the page are collapsed by default, and the feed view has an updated design.

#### Signature

`public Boolean compactFeed {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### feedFilterPosition

Indicates where the feed filters list is included in the layout.

#### Signature

`public Metadata.FeedLayoutFilterPosition feedFilterPosition {get; set;}`



#### Property Value

Type: [FeedLayoutFilterPosition Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayoutfilterposition/apex-enum-metadata-feedlayoutfilterposition.md#feedlayoutfilterposition-enum)

### feedFilters

The individual filters displayed in the feed filters list.

#### Signature

`public List<Metadata.FeedLayoutFilter> feedFilters {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[FeedLayoutFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayoutfilter/apex-class-metadata-feedlayoutfilter.md#feedlayoutfilter-class)>.

### fullWidthFeed

Specifies whether the feed expands horizontally to take up all available space on the page (`true`) or not (`false`).

#### Signature

`public Boolean fullWidthFeed {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hideSidebar

Specifies whether the sidebar is hidden (`true`) or not (`false`).

#### Signature

`public Boolean hideSidebar {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### highlightExternalFeedItems

Controls whether to highlight external feed items (true) or not (false).

#### Signature

`public Boolean highlightExternalFeedItems {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### leftComponents

The individual components displayed in the left column of the feed view.

#### Signature

`public List<Metadata.FeedLayoutComponent> leftComponents {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[FeedLayoutComponent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayoutcomponent/apex-class-metadata-feedlayoutcomponent.md#feedlayoutcomponent-class)>

### rightComponents

Lists the individual components displayed in the right column of the feed view.

#### Signature

`public List<Metadata.FeedLayoutComponent> rightComponents {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[FeedLayoutComponent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayoutcomponent/apex-class-metadata-feedlayoutcomponent.md#feedlayoutcomponent-class)>

### useInlineFiltersInConsole

Indicates whether to use inline filters in the Salesforce console.

#### Signature

`public Boolean useInlineFiltersInConsole {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## FeedLayout Methods

The following are methods for `FeedLayout`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.FeedLayout`.


### clone()

Makes a duplicate copy of the `Metadata.FeedLayout`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

