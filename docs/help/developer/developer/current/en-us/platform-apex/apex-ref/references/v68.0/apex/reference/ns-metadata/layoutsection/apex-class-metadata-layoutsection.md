---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86d15b73dc003f6e2d2fd47cd750c051a6e56f18b6a1b9eb341ffe91507d788c
title: LayoutSection Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/layoutsection/apex-class-metadata-layoutsection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-layoutsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bc626925ced7f6697e50b3f3df60a596249daabb91c755475887f326bdf01b8
products:
  - Salesforce Platform
---

# LayoutSection Class

Represents a section of a page layout, such as the Custom Links section.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “LayoutSection” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[LayoutSection Properties](#layoutsection-properties)**  

-   **[LayoutSection Methods](#layoutsection-methods)**  


## LayoutSection Properties

The following are properties for `LayoutSection`.

-   **[customLabel](#customlabel)**  


    Indicates if this section's label is custom or standard (built-in).

-   **[detailHeading](#detailheading)**  


    Controls whether this heading appears on the detail page.

-   **[editHeading](#editheading)**  


    Controls whether this heading appears on the edit page.

-   **[label](#label)**  


    The label; either standard or custom, based on the customLabel property.

-   **[layoutColumns](#layoutcolumns)**  


    Lists the layout columns. You can have one, two, or three columns, ordered left to right, are possible.

-   **[style](#style)**  


    The style of the layout for this section.


### customLabel

Indicates if this section's label is custom or standard (built-in).

#### Signature

`public Boolean customLabel {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `detailHeading`

Controls whether this heading appears on the detail page.

#### Signature

`public Boolean detailHeading {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### `editHeading`

Controls whether this heading appears on the edit page.

#### Signature

`public Boolean editHeading {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### label

The label; either standard or custom, based on the customLabel property.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### layoutColumns

Lists the layout columns. You can have one, two, or three columns, ordered left to right, are possible.

#### Signature

`public List<Metadata.LayoutColumn> layoutColumns {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.LayoutColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/layoutcolumn/apex-class-metadata-layoutcolumn.md#layoutcolumn-class)>

### style

The style of the layout for this section.

#### Signature

`public Metadata.LayoutSectionStyle style {get; set;}`



#### Property Value

Type: [Metadata.LayoutSectionStyle](https://developer.salesforce.com/docs/platform/apex-ref/references/layoutsectionstyle/apex-enum-metadata-layoutsectionstyle.md#layoutsectionstyle-enum)

## LayoutSection Methods

The following are methods for `LayoutSection`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.LayoutSection`.


### clone()

Makes a duplicate copy of the `Metadata.LayoutSection`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

