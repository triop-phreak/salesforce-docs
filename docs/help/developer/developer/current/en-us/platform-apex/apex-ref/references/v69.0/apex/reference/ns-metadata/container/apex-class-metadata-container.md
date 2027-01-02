---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d02a3381d537647bc80ba1bc8ba37f47438ebb438c5b84b52b83cec5d291f685
title: Container Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/container/apex-class-metadata-container.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-container.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b66f7fe17ead9eec95efc295e8bdef35dca2a8e59bcac9089625c5c33c54d09
products:
  - Salesforce Platform
---

# Container Class

Represents a location and style in which to display more than one custom console component in the sidebars of the console.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “Container” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[Container Properties](#container-properties)**  

-   **[Container Methods](#container-methods)**  


## Container Properties

The following are properties for `Container`.

-   **[height](#height)**  


    The height of the component’s container. The `unit` property determines the unit of measurement, in pixels or percent.

-   **[isContainerAutoSizeEnabled](#iscontainerautosizeenabled)**  


    If set to true, stacked console components in the sidebars autosize vertically.

-   **[region](#region)**  


    The location of the component’s container (right, left, bottom, top).

-   **[sidebarComponents](#sidebarcomponents)**  


    Represents a specific custom console component to display in the components’ container.

-   **[style](#style)**  


    The style of the container in which to display multiple components (stack, tab, accordion).

-   **[unit](#unit)**  


    The unit of measurement, in pixels or percent, for the height or width of the components’ container.

-   **[width](#width)**  


    The width of the component’s container. The `unit` property determines the unit of measurement, in pixels or percent.


### height

The height of the component’s container. The `unit` property determines the unit of measurement, in pixels or percent.

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### isContainerAutoSizeEnabled

If set to true, stacked console components in the sidebars autosize vertically.

#### Signature

`public Boolean isContainerAutoSizeEnabled {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### region

The location of the component’s container (right, left, bottom, top).

#### Signature

`public String region {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### sidebarComponents

Represents a specific custom console component to display in the components’ container.

#### Signature

`public List<Metadata.SidebarComponent> sidebarComponents {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.SidebarComponent](https://developer.salesforce.com/docs/platform/apex-ref/references/sidebarcomponent/apex-class-metadata-sidebarcomponent.md#sidebarcomponent-class)>

### style

The style of the container in which to display multiple components (stack, tab, accordion).

#### Signature

`public String style {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### unit

The unit of measurement, in pixels or percent, for the height or width of the components’ container.

#### Signature

`public String unit {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### width

The width of the component’s container. The `unit` property determines the unit of measurement, in pixels or percent.

#### Signature

`public Integer width {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## Container Methods

The following are methods for `Container`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.Container`.


### clone()

Makes a duplicate copy of the `Metadata.Container`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

