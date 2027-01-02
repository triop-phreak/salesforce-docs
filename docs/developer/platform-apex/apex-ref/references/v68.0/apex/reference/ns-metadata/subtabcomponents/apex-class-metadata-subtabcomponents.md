---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15fdce4a452a570ce5e758fc961a4a51a96a97f8d8e6abd4a82ad9565f6a0e71
title: SubtabComponents Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/subtabcomponents/apex-class-metadata-subtabcomponents.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-subtabcomponents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e681194dc942e832382e16d731813400732d41fca5975c1100b35dc5efaacf3
products:
  - Salesforce Platform
---

# SubtabComponents Class

Represents custom console components on subtabs in the Salesforce console.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “SubtabComponents” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[SubtabComponents Properties](#subtabcomponents-properties)**  

-   **[SubtabComponents Methods](#subtabcomponents-methods)**  


## SubtabComponents Properties

The following are properties for `SubtabComponents`.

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

## SubtabComponents Methods

The following are methods for `SubtabComponents`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.SubtabComponents`.


### clone()

Makes a duplicate copy of the `Metadata.SubtabComponents`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

