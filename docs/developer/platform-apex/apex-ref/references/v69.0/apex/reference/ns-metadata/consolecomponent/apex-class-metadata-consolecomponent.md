---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 329ea29c7dccd42ea412c13705474f116d9508fca49050268d08eed875c6d64a
title: ConsoleComponent Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/consolecomponent/apex-class-metadata-consolecomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-consolecomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 040f87927436b6e6501bb80fc1f21af2e77f2a04db16a79b0cbdd487e13dcd47
products:
  - Salesforce Platform
---

# ConsoleComponent Class

Represents a custom console component on a section of a page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “ConsoleComponent” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[ConsoleComponent Properties](#consolecomponent-properties)**  

-   **[ConsoleComponent Methods](#consolecomponent-methods)**  


## ConsoleComponent Properties

The following are properties for `ConsoleComponent`.

-   **[height](#height)**  


    The height of the custom console component in pixels.

-   **[location](#location)**  


    The location of the custom console component on the page layout. Valid values are right, left, top, and bottom.

-   **[visualforcePage](#visualforcepage)**  


    The unique name of the custom console component.

-   **[width](#width)**  


    The width of the custom console component in pixels.


### height

The height of the custom console component in pixels.

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### location

The location of the custom console component on the page layout. Valid values are right, left, top, and bottom.

#### Signature

`public String location {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### visualforcePage

The unique name of the custom console component.

#### Signature

`public String visualforcePage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### width

The width of the custom console component in pixels.

#### Signature

`public Integer width {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## ConsoleComponent Methods

The following are methods for `ConsoleComponent`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.ConsoleComponent`.


### clone()

Makes a duplicate copy of the `Metadata.ConsoleComponent`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

