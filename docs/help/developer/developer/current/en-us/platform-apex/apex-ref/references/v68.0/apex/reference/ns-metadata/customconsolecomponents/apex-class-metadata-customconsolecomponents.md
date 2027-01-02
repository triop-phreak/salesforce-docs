---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d8d2916d7880cc26700d9f2550177139f077264e2111072d0d98e188e96a4ad
title: CustomConsoleComponents Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/customconsolecomponents/apex-class-metadata-customconsolecomponents.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-customconsolecomponents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc63a521cd40d56b88d89f551a06b889eb9367f0b80214f7e73b4f30ed2e569d
products:
  - Salesforce Platform
---

# CustomConsoleComponents Class

Represents custom console components (Visualforce pages, lookup fields, or related lists) on a page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “CustomConsoleComponents” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[CustomConsoleComponents Properties](#customconsolecomponents-properties)**  

-   **[CustomConsoleComponents Methods](#customconsolecomponents-methods)**  


## CustomConsoleComponents Properties

The following are properties for `CustomConsoleComponents`.

-   **[primaryTabComponents](#primarytabcomponents)**  


    Represents custom console components on primary tabs in the Salesforce console.

-   **[subtabComponents](#subtabcomponents)**  


    Represents custom console components on subtabs in the Salesforce console.


### primaryTabComponents

Represents custom console components on primary tabs in the Salesforce console.

#### Signature

`public Metadata.PrimaryTabComponents primaryTabComponents {get; set;}`



#### Property Value

Type: [Metadata.PrimaryTabComponents](https://developer.salesforce.com/docs/platform/apex-ref/references/primarytabcomponents/apex-class-metadata-primarytabcomponents.md#primarytabcomponents-class)

### subtabComponents

Represents custom console components on subtabs in the Salesforce console.

#### Signature

`public Metadata.SubtabComponents subtabComponents {get; set;}`



#### Property Value

Type: [Metadata.SubtabComponents](https://developer.salesforce.com/docs/platform/apex-ref/references/subtabcomponents/apex-class-metadata-subtabcomponents.md#subtabcomponents-class)

## CustomConsoleComponents Methods

The following are methods for `CustomConsoleComponents`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.CustomConsoleComponents`.


### clone()

Makes a duplicate copy of the `Metadata.CustomConsoleComponents`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

