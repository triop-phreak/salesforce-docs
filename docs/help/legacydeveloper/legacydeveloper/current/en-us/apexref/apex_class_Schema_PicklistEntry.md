---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6664b583af05be477985db59bee879a9ddfba1cd07cff1d51e76e8119cc401dc
title: PicklistEntry Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Schema_PicklistEntry.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce3695a26eec44892c84d179679ccb1664c6caae5f7c76967756f69798a76467
description: Represents a picklist entry.Returns the display name of this item in the picklist.Returns the value of this item in the picklist.Returns true if this item must be displayed in the drop-down list for the picklist field in the user interface, false otherwise.Returns true if this item is the default value for the picklist, false otherwise. Only one item in a picklist can be designated as the default.
---
# PicklistEntry Class

Represents a picklist entry.

## Namespace

[Schema](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Schema.htm "The Schema namespace provides classes and methods for schema metadata information.")

## Usage

Picklist fields contain a list of one or more items from which a user chooses a single item. They display as drop-down lists in the Salesforce user interface. One of the items can be configured as the default item.

A Schema.PicklistEntry object is returned from the field describe result using the getPicklistValues method. For example:

Schema.DescribeFieldResult F = Account.Industry.getDescribe();
List<Schema.PicklistEntry> P = F.getPicklistValues();

## PicklistEntry Methods

The following are methods for PicklistEntry. All are instance methods.

- **[getLabel()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm#apex_Schema_PicklistEntry_getLabel)**  
    Returns the display name of this item in the picklist.
- **[getValue()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm#apex_Schema_PicklistEntry_getValue)**  
    Returns the value of this item in the picklist.
- **[isActive()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm#apex_Schema_PicklistEntry_isActive)**  
    Returns true if this item must be displayed in the drop-down list for the picklist field in the user interface, false otherwise.
- **[isDefaultValue()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_PicklistEntry.htm#apex_Schema_PicklistEntry_isDefaultValue)**  
    Returns true if this item is the default value for the picklist, false otherwise. Only one item in a picklist can be designated as the default.

### getLabel()

Returns the display name of this item in the picklist.

#### Signature

public String getLabel()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getValue()

Returns the value of this item in the picklist.

#### Signature

public String getValue()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### isActive()

Returns true if this item must be displayed in the drop-down list for the picklist field in the user interface, false otherwise.

#### Signature

public Boolean isActive()

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

### isDefaultValue()

Returns true if this item is the default value for the picklist, false otherwise. Only one item in a picklist can be designated as the default.

#### Signature

public Boolean isDefaultValue()

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")