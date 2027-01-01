---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 983d703dc680f9d59dc986b5944b043a9ac31f91d6ce32c493c2e5d3ee10cfaf
title: Action.GenericType Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Invocable_Action_GenericType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action_GenericType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bebb3862fc8c763802de9a66b7281a4b979fab74f6dbcb40a7c9613e6740488
description: Contains methods to get metadata about generic type parameters for invocable actions.Gets the description of a generic type parameter of an invocable action.Gets the label of a generic type parameter of an invocable action.Gets the name of a generic type parameter of an invocable action.Gets the super type of a generic type parameter of an invocable action.
---
# Action.GenericType Class

Contains methods to get metadata about generic type parameters for invocable actions.

## Namespace

[Invocable](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Invocable.htm "The Invocable namespace provides classes for calling invocable actions from Apex.")

- **[Action.GenericType Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action_GenericType.htm#apex_Invocable_Action_GenericType_methods)**

## Action.GenericType Methods

The following are methods for Action.GenericType.

- **[getDescription()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action_GenericType.htm#apex_Invocable_Action_GenericType_getDescription)**  
    Gets the description of a generic type parameter of an invocable action.
- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action_GenericType.htm#apex_Invocable_Action_GenericType_getLabel)**  
    Gets the label of a generic type parameter of an invocable action.
- **[getName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action_GenericType.htm#apex_Invocable_Action_GenericType_getName)**  
    Gets the name of a generic type parameter of an invocable action.
- **[getSuperType()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action_GenericType.htm#apex_Invocable_Action_GenericType_getSuperType)**  
    Gets the super type of a generic type parameter of an invocable action.

### getDescription()

Gets the description of a generic type parameter of an invocable action.

#### Signature

public String getDescription()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

Description of the generic type parameter of the invocable action.

### getLabel()

Gets the label of a generic type parameter of an invocable action.

#### Signature

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

Label of the generic type parameter of the invocable action.

### getName()

Gets the name of a generic type parameter of an invocable action.

#### Signature

public String getName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

Name of the generic type parameter of the invocable action.

### getSuperType()

Gets the super type of a generic type parameter of an invocable action.

#### Signature

public String getSuperType()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

Super type of the generic type parameter of the invocable action.