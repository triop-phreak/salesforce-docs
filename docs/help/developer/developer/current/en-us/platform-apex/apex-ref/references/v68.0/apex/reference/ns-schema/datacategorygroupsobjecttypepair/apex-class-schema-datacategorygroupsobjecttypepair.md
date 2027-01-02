---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26925199a5bc7969df0e741c827c4e3b0f0caaefe85918f1e009dccbfa2d3d3c
title: DataCategoryGroupSobjectTypePair Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/datacategorygroupsobjecttypepair/apex-class-schema-datacategorygroupsobjecttypepair.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-datacategorygroupsobjecttypepair.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b21725ae5fc74ce797bf05b9d27b3e6e836ab5222e7f93749347912f64c263ac
products:
  - Salesforce Platform
---

# DataCategoryGroupSobjectTypePair Class

Specifies a category group and an associated object.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

Schema.DataCategoryGroupSobjectTypePair is used by the `describeDataCategory GroupStructures` method to return the categories available to this object.

-   **[DataCategoryGroupSobjectTypePair Constructors](#datacategorygroupsobjecttypepair-constructors)**  

-   **[DataCategoryGroupSobjectTypePair Methods](#datacategorygroupsobjecttypepair-methods)**  


## DataCategoryGroupSobjectTypePair Constructors

The following are constructors for `DataCategoryGroupSobjectTypePair`.

-   **[DataCategoryGroupSobjectTypePair()](#datacategorygroupsobjecttypepair)**  


    Creates a new instance of the `Schema.DataCategoryGroupSobjectTypePair` class.


### DataCategoryGroupSobjectTypePair()

Creates a new instance of the `Schema.DataCategoryGroupSobjectTypePair` class.

#### Signature

`public DataCategoryGroupSobjectTypePair()`



## DataCategoryGroupSobjectTypePair Methods

The following are methods for `DataCategoryGroupSobjectTypePair`. All are instance methods.

-   **[getDataCategoryGroupName()](#getdatacategorygroupname)**  


    Returns the unique name used by the API to access the data category group.

-   **[getSobject()](#getsobject)**  


    Returns the object name associated with the data category group.

-   **[setDataCategoryGroupName(name)](#setdatacategorygroupnamename)**  


    Specifies the unique name used by the API to access the data category group.

-   **[setSobject(sObjectName)](#setsobjectsobjectname)**  


    Sets the sObject associated with the data category group.


### getDataCategoryGroupName()

Returns the unique name used by the API to access the data category group.

#### Signature

`public String getDataCategoryGroupName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSobject()

Returns the object name associated with the data category group.

#### Signature

`public String getSobject()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setDataCategoryGroupName(name)

Specifies the unique name used by the API to access the data category group.

#### Signature

`public String setDataCategoryGroupName(String name)`



#### Parameters

-   **name**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setSobject(sObjectName)

Sets the sObject associated with the data category group.

#### Signature

`public Void setSobject(String sObjectName)`



#### Parameters

-   **_sObjectName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The _sObjectName_ is the object name associated with the data category group. Valid values are:

    -   `KnowledgeArticleVersion`—for article types.
    -   `Question`—for questions from Answers.

#### Return Value

Type: Void

