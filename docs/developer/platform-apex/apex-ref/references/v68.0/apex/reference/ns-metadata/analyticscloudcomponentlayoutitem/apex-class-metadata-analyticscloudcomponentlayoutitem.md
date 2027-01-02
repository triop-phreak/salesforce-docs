---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3322b5d2898c613a73e3dd4a4da889a264bd7b540a4eca58e832b2b8ed891c58
title: AnalyticsCloudComponentLayoutItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/analyticscloudcomponentlayoutitem/apex-class-metadata-analyticscloudcomponentlayoutitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-analyticscloudcomponentlayoutitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 479fae8043f2716def54fd33554a8b733ca16fdd31420a621b986444b6806260
products:
  - Salesforce Platform
---

# AnalyticsCloudComponentLayoutItem Class

Represents the settings for a Wave Analytics dashboard on a standard or custom page.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “AnalyticsCloudComponentLayoutItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[AnalyticsCloudComponentLayoutItem Properties](#analyticscloudcomponentlayoutitem-properties)**  

-   **[AnalyticsCloudComponentLayoutItem Methods](#analyticscloudcomponentlayoutitem-methods)**  


## AnalyticsCloudComponentLayoutItem Properties

The following are properties for `AnalyticsCloudComponentLayoutItem`.

-   **[assetType](#assettype)**  


    Specifies the type of Wave Analytics asset.

-   **[devName](#devname)**  


    Unique development name of the dashboard to add.

-   **[error](#error)**  


    An error string that is populated only when an error occurred in the underlying dashboard.

-   **[filter](#filter)**  


    Dashboard filters for mapping data fields in the dashboard to the object’s fields.

-   **[height](#height)**  


    Specifies the height of the dashboard, in pixels.

-   **[hideOnError](#hideonerror)**  


    Controls whether users see a dashboard that has an error.

-   **[showHeader](#showheader)**  


    If `true`, includes the dashboard’s header bar. If `false`, the dashboard appears without a header bar.

-   **[showSharing](#showsharing)**  


    If set to true, and the dashboard is shareable the dashboard shows the Share icon. If set to false, the dashboard doesn’t show the Share icon.

-   **[showTitle](#showtitle)**  


    If true, includes the dashboard’s title above the dashboard. If false, the dashboard appears without a title.

-   **[width](#width)**  


    Specifies the width of the dashboard, in pixels or percentage.


### assetType

Specifies the type of Wave Analytics asset.

#### Signature

`public String assetType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### devName

Unique development name of the dashboard to add.

#### Signature

`public String devName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### error

An error string that is populated only when an error occurred in the underlying dashboard.

#### Signature

`public String error {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### filter

Dashboard filters for mapping data fields in the dashboard to the object’s fields.

#### Signature

`public String filter {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### height

Specifies the height of the dashboard, in pixels.

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### hideOnError

Controls whether users see a dashboard that has an error.

#### Signature

`public Boolean hideOnError {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showHeader

If `true`, includes the dashboard’s header bar. If `false`, the dashboard appears without a header bar.

#### Signature

`public Boolean showHeader {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showSharing

If set to true, and the dashboard is shareable the dashboard shows the Share icon. If set to false, the dashboard doesn’t show the Share icon.

#### Signature

`public Boolean showSharing {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showTitle

If true, includes the dashboard’s title above the dashboard. If false, the dashboard appears without a title.

#### Signature

`public Boolean showTitle {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### width

Specifies the width of the dashboard, in pixels or percentage.

#### Signature

`public String width {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## AnalyticsCloudComponentLayoutItem Methods

The following are methods for `AnalyticsCloudComponentLayoutItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.AnalyticsCloudComponentLayoutItem`.


### clone()

Makes a duplicate copy of the `Metadata.AnalyticsCloudComponentLayoutItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

