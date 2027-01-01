---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 98126c6af3b34bd5d7250056ffe9bbe655d9232e3eef163af1ef1357d91a954a
title: RelatedContentItem Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Metadata_RelatedContentItem.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContentItem.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa130a6de930ed0bddfd6e4bdda2ee61c45ad2abd003ccb5d98b1c2b89f84307
description: Represents an individual item in the RelatedContent list.An individual layout item in the Mobile Cards section.Makes a duplicate copy of the Metadata.RelatedContentItem.
---
# RelatedContentItem Class

Represents an individual item in the RelatedContent list.

## Namespace

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Metadata.htm "The Metadata namespace provides classes and methods for working with custom metadata in Salesforce")

## Usage

Use this class when accessing [Metadata.Layout](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Layout.htm#apex_class_Metadata_Layout "Represents the metadata associated with a page layout.") metadata components. For more information, see “RelatedContentItem” in the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_intro.htm).

- **[RelatedContentItem Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContentItem.htm#apex_Metadata_RelatedContentItem_properties)**
- **[RelatedContentItem Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContentItem.htm#apex_Metadata_RelatedContentItem_methods)**

## RelatedContentItem Properties

The following are properties for RelatedContentItem.

- **[layoutItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContentItem.htm#apex_Metadata_RelatedContentItem_layoutItem)**  
    An individual layout item in the Mobile Cards section.

### layoutItem

An individual layout item in the Mobile Cards section.

#### Signature

public Metadata.LayoutItem layoutItem {get; set;}

#### Property Value

Type: [Metadata.LayoutItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_LayoutItem.htm#apex_class_Metadata_LayoutItem "Represents the valid values that define a layout item.")

## RelatedContentItem Methods

The following are methods for RelatedContentItem.

- **[clone()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContentItem.htm#apex_Metadata_RelatedContentItem_clone)**  
    Makes a duplicate copy of the Metadata.RelatedContentItem.

### clone()

Makes a duplicate copy of the Metadata.RelatedContentItem.

#### Signature

public Object clone()

#### Return Value

Type: Object