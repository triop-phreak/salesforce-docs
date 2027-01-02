---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de57c7367a21659548fd7b010fc2698ea1026f0020140faf6fb6bb65b9d9bc6a
title: LayoutItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/layoutitem/apex-class-metadata-layoutitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-layoutitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5a957a2aad99775e8fd7a76397fcc3b03179e0d15534375c5edeab598f57b99
products:
  - Salesforce Platform
---

# LayoutItem Class

Represents the valid values that define a layout item.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “LayoutItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[LayoutItem Properties](#layoutitem-properties)**  

-   **[LayoutItem Methods](#layoutitem-methods)**  


## LayoutItem Properties

The following are properties for `LayoutItem`.

-   **[analyticsCloudComponent](#analyticscloudcomponent)**  


    A Wave Analytics dashboard component on a page.

-   **[behavior](#behavior)**  


    Determines the field behavior.

-   **[canvas](#canvas)**  


    References a canvas app.

-   **[component](#component)**  


    References a component.

-   **[customLink](#customlink)**  


    The custom link reference.

-   **[emptySpace](#emptyspace)**  


    Controls if this layout item is a blank space.

-   **[field](#field)**  


    The field name reference, relative to the layout, for example “Description” or “MyField__c”.

-   **[height](#height)**  


    For s-controls and pages only, the height in pixels.

-   **[page_x](#page_x)**  


    Reference to a Visualforce page.

-   **[reportChartComponent](#reportchartcomponent)**  


    Refers to a report chart that you can add to a standard or custom object page.

-   **[scontrol](#scontrol)**  


    Reference to an s-control.

-   **[showLabel](#showlabel)**  


    For s-control and pages only, whether to show the label.

-   **[showScrollbars](#showscrollbars)**  


    For s-control and pages only, whether to show scrollbars.

-   **[width](#width)**  


    For s-control and pages only, the width in pixels or percent. Pixel values are simply the number of pixels, for example, 500. Percentage values must include the percent sign, for example, 20%.


### analyticsCloudComponent

A Wave Analytics dashboard component on a page.

#### Signature

`public Metadata.AnalyticsCloudComponentLayoutItem analyticsCloudComponent {get; set;}`



#### Property Value

Type: [Metadata.AnalyticsCloudComponentLayoutItem](https://developer.salesforce.com/docs/platform/apex-ref/references/analyticscloudcomponentlayoutitem/apex-class-metadata-analyticscloudcomponentlayoutitem.md#analyticscloudcomponentlayoutitem-class)

### behavior

Determines the field behavior.

#### Signature

`public Metadata.UiBehavior behavior {get; set;}`



#### Property Value

Type: [Metadata.UiBehavior](https://developer.salesforce.com/docs/platform/apex-ref/references/uibehavior/apex-enum-metadata-uibehavior.md#uibehavior-enum)

### canvas

References a canvas app.

#### Signature

`public String canvas {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### component

References a component.

#### Signature

`public String component {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### customLink

The custom link reference.

#### Signature

`public String customLink {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### emptySpace

Controls if this layout item is a blank space.

#### Signature

`public Boolean emptySpace {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### field

The field name reference, relative to the layout, for example “Description” or “MyField__c”.

#### Signature

`public String field {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### height

For s-controls and pages only, the height in pixels.

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### page_x

Reference to a Visualforce page.

#### Signature

`public String page_x {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### reportChartComponent

Refers to a report chart that you can add to a standard or custom object page.

#### Signature

`public Metadata.ReportChartComponentLayoutItem reportChartComponent {get; set;}`



#### Property Value

Type: [Metadata.ReportChartComponentLayoutItem](https://developer.salesforce.com/docs/platform/apex-ref/references/reportchartcomponentlayoutitem/apex-class-metadata-reportchartcomponentlayoutitem.md#reportchartcomponentlayoutitem-class)

### scontrol

Reference to an s-control.

#### Signature

`public String scontrol {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### showLabel

For s-control and pages only, whether to show the label.

#### Signature

`public Boolean showLabel {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showScrollbars

For s-control and pages only, whether to show scrollbars.

#### Signature

`public Boolean showScrollbars {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### width

For s-control and pages only, the width in pixels or percent. Pixel values are simply the number of pixels, for example, 500. Percentage values must include the percent sign, for example, 20%.

#### Signature

`public String width {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## LayoutItem Methods

The following are methods for `LayoutItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.LayoutItem`.


### clone()

Makes a duplicate copy of the `Metadata.LayoutItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

