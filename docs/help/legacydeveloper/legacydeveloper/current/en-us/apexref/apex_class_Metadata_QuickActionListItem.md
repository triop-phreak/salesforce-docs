---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: eb336a8fd087304167019463bb475e2a4ee7512fbd2ee684f1876570f3eca9d1
title: QuickActionListItem Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Metadata_QuickActionListItem.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionListItem.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3dfe9c644475e940b97dc22037a9cea8ffd316d2115cd8133f756e95fdbbc7fa
description: Represents an action in the QuickActionList.The API name of the action.Makes a duplicate copy of the Metadata.QuickActionListItem.
---
# QuickActionListItem Class

Represents an action in the QuickActionList.

## Namespace

[Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Metadata.htm "The Metadata namespace provides classes and methods for working with custom metadata in Salesforce")

## Usage

Use this class when accessing [Metadata.Layout](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_Layout.htm#apex_class_Metadata_Layout "Represents the metadata associated with a page layout.") metadata components. For more information, see “QuickActionListItem” in the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_meta.meta/api_meta/meta_intro.htm).

- **[QuickActionListItem Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionListItem.htm#apex_Metadata_QuickActionListItem_properties)**
- **[QuickActionListItem Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionListItem.htm#apex_Metadata_QuickActionListItem_methods)**

## QuickActionListItem Properties

The following are properties for QuickActionListItem.

- **[quickActionName](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionListItem.htm#apex_Metadata_QuickActionListItem_quickActionName)**  
    The API name of the action.

### quickActionName

The API name of the action.

#### Signature

public String quickActionName {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

## QuickActionListItem Methods

The following are methods for QuickActionListItem.

- **[clone()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Metadata_QuickActionListItem.htm#apex_Metadata_QuickActionListItem_clone)**  
    Makes a duplicate copy of the Metadata.QuickActionListItem.

### clone()

Makes a duplicate copy of the Metadata.QuickActionListItem.

#### Signature

public Object clone()

#### Return Value

Type: Object