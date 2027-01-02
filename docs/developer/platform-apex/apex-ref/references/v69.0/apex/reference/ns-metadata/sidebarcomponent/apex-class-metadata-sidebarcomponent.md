---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22ca7ed0f323f8e80b897d15688fcf9f7b35a6750f98e1b3b0cda38f80c96a68
title: SidebarComponent Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/sidebarcomponent/apex-class-metadata-sidebarcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-sidebarcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40605449e81a2e10dc6f0486e7d0ab2806c5e2d4475a7e0941f5f1aca4d9d0bd
products:
  - Salesforce Platform
---

# SidebarComponent Class

Represents a specific custom console component to display in a container that hosts multiple components in one of the sidebars of the Salesforce console.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “SidebarComponent” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[SidebarComponent Properties](#sidebarcomponent-properties)**  

-   **[SidebarComponent Methods](#sidebarcomponent-methods)**  


## SidebarComponent Properties

The following are properties for `SidebarComponent`.

-   **[componentType](#componenttype)**  


    Specifies the component type. Valid values are “KnowledgeOne”, “Lookup”, “Milestones”, “RelatedList”, “Topics”, “Files”, and “CaseExperts”.

-   **[createAction](#createaction)**  


    If the component is a lookup field, the name of the quick action used to create a record.

-   **[enableLinking](#enablelinking)**  


    If the component is a lookup field, lets users associate a record with this field.

-   **[height](#height)**  


    The height of the component in the container. The `unit` property determines the unit of measurement, in pixels or percent.

-   **[knowledgeOneEnable](#knowledgeoneenable)**  


    Indicates if the component is enabled for Knowledge One.

-   **[label](#label)**  


    The name of the component as it displays to console users. Available for components in a container with the style of tabs or accordion.

-   **[lookup](#lookup)**  


    If the component is a lookup field, the name of the field.

-   **[page_x](#page_x)**  


    If the component is a Visualforce page, the name of the Visualforce page.

-   **[relatedLists](#relatedlists)**  


    If the component is a related list component, the list of related list names.

-   **[unit](#unit)**  


    The unit of measurement (pixels or percent) for the height and width of the component in the container.

-   **[updateAction](#updateaction)**  


    If the component is a lookup field, the name of the quick action used to update a record.

-   **[width](#width)**  


    The width of the component in the container. The `unit` property determines the unit of measurement, in pixels or percent.


### componentType

Specifies the component type. Valid values are “KnowledgeOne”, “Lookup”, “Milestones”, “RelatedList”, “Topics”, “Files”, and “CaseExperts”.

#### Signature

`public String componentType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### createAction

If the component is a lookup field, the name of the quick action used to create a record.

#### Signature

`public String createAction {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### enableLinking

If the component is a lookup field, lets users associate a record with this field.

#### Signature

`public Boolean enableLinking {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### height

The height of the component in the container. The `unit` property determines the unit of measurement, in pixels or percent.

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### knowledgeOneEnable

Indicates if the component is enabled for Knowledge One.

#### Signature

`public Boolean knowledgeOneEnable {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### label

The name of the component as it displays to console users. Available for components in a container with the style of tabs or accordion.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### lookup

If the component is a lookup field, the name of the field.

#### Signature

`public String lookup {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### page_x

If the component is a Visualforce page, the name of the Visualforce page.

#### Signature

`public String page_x {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### relatedLists

If the component is a related list component, the list of related list names.

#### Signature

`public List<Metadata.RelatedList> relatedLists {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.RelatedList](https://developer.salesforce.com/docs/platform/apex-ref/references/relatedlist/apex-class-metadata-relatedlist.md#relatedlist-class)>

### unit

The unit of measurement (pixels or percent) for the height and width of the component in the container.

#### Signature

`public String unit {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### updateAction

If the component is a lookup field, the name of the quick action used to update a record.

#### Signature

`public String updateAction {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### width

The width of the component in the container. The `unit` property determines the unit of measurement, in pixels or percent.

#### Signature

`public Integer width {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## SidebarComponent Methods

The following are methods for `SidebarComponent`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.SidebarComponent`.


### clone()

Makes a duplicate copy of the `Metadata.SidebarComponent`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

