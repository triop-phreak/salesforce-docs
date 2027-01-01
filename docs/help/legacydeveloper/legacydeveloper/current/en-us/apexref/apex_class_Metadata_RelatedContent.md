---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 13874a649b8adef9a3c56426da5d827c91fa7feca547d89d1cf04798eaaba326
title: RelatedContent Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Metadata_RelatedContent.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContent.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65e9aea3e45879fb730eb3a6d9bcd787486b1395ad1d10d73394551a967cd453
description: Represents the Mobile Cards section of the page layout.A list of layout items in the Mobile Cards section of the page layout.Makes a duplicate copy of the Metadata.RelatedContent.
---
# RelatedContent Class

Represents the Mobile Cards section of the page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Metadata.htm "The Metadata namespace provides classes and methods for working with custom metadata in Salesforce")

## Usage

Use this class when accessing [Metadata.Layout](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Layout.htm#apex_class_Metadata_Layout "Represents the metadata associated with a page layout.") metadata components. For more information, see “RelatedContent” in the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_intro.htm).

- **[RelatedContent Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContent.htm#apex_Metadata_RelatedContent_properties)**
- **[RelatedContent Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContent.htm#apex_Metadata_RelatedContent_methods)**

## RelatedContent Properties

The following are properties for RelatedContent.

- **[relatedContentItems](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContent.htm#apex_Metadata_RelatedContent_relatedContentItems)**  
    A list of layout items in the Mobile Cards section of the page layout.

### relatedContentItems

A list of layout items in the Mobile Cards section of the page layout.

#### Signature

public List<Metadata.RelatedContentItem> relatedContentItems {get; set;}

#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[Metadata.RelatedContentItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContentItem.htm#apex_class_Metadata_RelatedContentItem "Represents an individual item in the RelatedContent list.")\>

## RelatedContent Methods

The following are methods for RelatedContent.

- **[clone()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_RelatedContent.htm#apex_Metadata_RelatedContent_clone)**  
    Makes a duplicate copy of the Metadata.RelatedContent.

### clone()

Makes a duplicate copy of the Metadata.RelatedContent.

#### Signature

public Object clone()

#### Return Value

Type: Object