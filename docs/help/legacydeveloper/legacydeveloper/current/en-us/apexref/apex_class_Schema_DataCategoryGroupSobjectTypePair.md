---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ddf1e4a8f004e35aedc4b7f81e08296de61330c008cb412a86279f30b619ebb8
title: DataCategoryGroupSobjectTypePair Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebed87e75e039a0802164d83cd8433c1339687ffae9fb8f028c27816d0d589a9
description: Specifies a category group and an associated object.Creates a new instance of the Schema.DataCategoryGroupSobjectTypePair class.Returns the unique name used by the API to access the data category group.Returns the object name associated with the data category group.Specifies the unique name used by the API to access the data category group.Sets the sObject associated with the data category group.
---
# DataCategoryGroupSobjectTypePair Class

Specifies a category group and an associated object.

## Namespace

[Schema](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Schema.htm "The Schema namespace provides classes and methods for schema metadata information.")

## Usage

Schema.DataCategoryGroupSobjectTypePair is used by the describeDataCategory GroupStructures method to return the categories available to this object.

- **[DataCategoryGroupSobjectTypePair Constructors](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_Schema_DataCategoryGroupSobjectTypePair_constructors)**
- **[DataCategoryGroupSobjectTypePair Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_Schema_DataCategoryGroupSobjectTypePair_methods)**

## DataCategoryGroupSobjectTypePair Constructors

The following are constructors for DataCategoryGroupSobjectTypePair.

- **[DataCategoryGroupSobjectTypePair()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_Schema_DataCategoryGroupSobjectTypePair_ctor)**  
    Creates a new instance of the Schema.DataCategoryGroupSobjectTypePair class.

### DataCategoryGroupSobjectTypePair()

Creates a new instance of the Schema.DataCategoryGroupSobjectTypePair class.

#### Signature

public DataCategoryGroupSobjectTypePair()

## DataCategoryGroupSobjectTypePair Methods

The following are methods for DataCategoryGroupSobjectTypePair. All are instance methods.

- **[getDataCategoryGroupName()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_Schema_DataCategoryGroupSobjectTypePair_getDataCategoryGroupName)**  
    Returns the unique name used by the API to access the data category group.
- **[getSobject()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_System_DataCategoryGroupSobjectTypePair_getSobject)**  
    Returns the object name associated with the data category group.
- **[setDataCategoryGroupName(name)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_Schema_DataCategoryGroupSobjectTypePair_setDataCategoryGroupName)**  
    Specifies the unique name used by the API to access the data category group.
- **[setSobject(sObjectName)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Schema_DataCategoryGroupSobjectTypePair.htm#apex_Schema_DataCategoryGroupSobjectTypePair_setSobject)**  
    Sets the sObject associated with the data category group.

### getDataCategoryGroupName()

Returns the unique name used by the API to access the data category group.

#### Signature

public String getDataCategoryGroupName()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### getSobject()

Returns the object name associated with the data category group.

#### Signature

public String getSobject()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### setDataCategoryGroupName(name)

Specifies the unique name used by the API to access the data category group.

#### Signature

public String setDataCategoryGroupName(String name)

#### Parameters

- **name**: Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: Void

### setSobject(sObjectName)

Sets the sObject associated with the data category group.

#### Signature

public Void setSobject(String sObjectName)

#### Parameters

- **sObjectName**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")
    
    The sObjectName is the object name associated with the data category group. Valid values are:
    
    - KnowledgeArticleVersion—for article types.
    - Question—for questions from Answers.

#### Return Value

Type: Void