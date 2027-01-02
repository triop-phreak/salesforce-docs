---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90ee2eed9637337b92abac969fe71865d1c711e2c71bc1f3b29bc777ca25a695
title: PrimaryTabComponents Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/primarytabcomponents/apex-class-metadata-primarytabcomponents.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-primarytabcomponents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37ea949f38c3e65d1625778700b734652eaf9a39eac3934cfb73fc67c2d917ac
products:
  - Salesforce Platform
---

# PrimaryTabComponents Class

Represents custom console components on primary tabs in the Salesforce console.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “PrimaryTabComponents” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[PrimaryTabComponents Properties](#primarytabcomponents-properties)**  

-   **[PrimaryTabComponents Methods](#primarytabcomponents-methods)**  


## PrimaryTabComponents Properties

The following are properties for `PrimaryTabComponents`.

-   **[component](#component)**  


    Represents a custom console component (Visualforce page, lookup field, or related lists) on a section of a page layout.

-   **[containers](#containers)**  


    Represents a location and style in which to display more than one custom console component on the sidebars of the Salesforce console.


### component

Represents a custom console component (Visualforce page, lookup field, or related lists) on a section of a page layout.

#### Signature

`public List<Metadata.ConsoleComponent> component {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.ConsoleComponent](https://developer.salesforce.com/docs/platform/apex-ref/references/consolecomponent/apex-class-metadata-consolecomponent.md#consolecomponent-class)>

### containers

Represents a location and style in which to display more than one custom console component on the sidebars of the Salesforce console.

#### Signature

`public List<Metadata.Container> containers {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.Container](https://developer.salesforce.com/docs/platform/apex-ref/references/container/apex-class-metadata-container.md#container-class)>

## PrimaryTabComponents Methods

The following are methods for `PrimaryTabComponents`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.PrimaryTabComponents`.


### clone()

Makes a duplicate copy of the `Metadata.PrimaryTabComponents`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

