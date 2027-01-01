---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 359bfcc50fa6cfef522077fa26225f5beb062a660d8982d67d0d10b0a8b58d8b
title: QuickActionList Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Metadata_QuickActionList.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionList.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bf885f33c942a2a363134336525b154bc08cd6badf60bb990d9de6afbb09dd3
description: Represents the list of actions associated with the page layout.List of QuickActionList objects.Makes a duplicate copy of the Metadata.QuickActionList.
---
# QuickActionList Class

Represents the list of actions associated with the page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Metadata.htm "The Metadata namespace provides classes and methods for working with custom metadata in Salesforce")

## Usage

Use this class when accessing [Metadata.Layout](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Layout.htm#apex_class_Metadata_Layout "Represents the metadata associated with a page layout.") metadata components. For more information, see “QuickActionList” in the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_intro.htm).

- **[QuickActionList Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionList.htm#apex_Metadata_QuickActionList_properties)**
- **[QuickActionList Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionList.htm#apex_Metadata_QuickActionList_methods)**

## QuickActionList Properties

The following are properties for QuickActionList.

- **[quickActionListItems](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionList.htm#apex_Metadata_QuickActionList_quickActionListItems)**  
    List of QuickActionList objects.

### quickActionListItems

List of QuickActionList objects.

#### Signature

public List<Metadata.QuickActionListItem> quickActionListItems {get; set;}

#### Property Value

Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[Metadata.QuickActionListItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionListItem.htm#apex_class_Metadata_QuickActionListItem "Represents an action in the QuickActionList.")\>

## QuickActionList Methods

The following are methods for QuickActionList.

- **[clone()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionList.htm#apex_Metadata_QuickActionList_clone)**  
    Makes a duplicate copy of the Metadata.QuickActionList.

### clone()

Makes a duplicate copy of the Metadata.QuickActionList.

#### Signature

public Object clone()

#### Return Value

Type: Object