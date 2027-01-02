---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a7d4cf6eac4e829164024dbabbb069bf185191532070df23f664e64e804e167
title: Describe​DataCategoryGroupResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/describedatacategorygroupresult/apex-class-schema-describedatacategorygroupresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-describedatacategorygroupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd3a59be94649b633429a74974581876b756ba5906f3d43ec1a0663d2da82526
products:
  - Salesforce Platform
---

# Describe​DataCategoryGroupResult Class

Contains the list of the category groups associated with KnowledgeArticleVersion and Question.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `describeDataCategoryGroups` method returns a `Schema.DescribeDataCategoryGroupResult` object containing the list of the category groups associated with the specified object.

For additional information and code examples using `describeDataCategoryGroups`, see [Accessing All Data Categories Associated with an sObject](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-data-categories.html).

## Example

The following is an example of how to instantiate a data category group describe result object:


```apex
List <String> objType = new List<String>();
objType.add('KnowledgeArticleVersion');
objType.add('Question');

List<Schema.DescribeDataCategoryGroupResult> describeCategoryResult = 
   Schema.describeDataCategoryGroups(objType);
```

## DescribeDataCategoryGroupResult Methods

The following are methods for `DescribeDataCategoryGroupResult`. All are instance methods.

-   **[getCategoryCount()](#getcategorycount)**  


    Returns the number of visible data categories in the data category group.

-   **[getDescription()](#getdescription)**  


    Returns the description of the data category group.

-   **[getLabel()](#getlabel)**  


    Returns the label for the data category group used in the Salesforce user interface.

-   **[getName()](#getname)**  


    Returns the unique name used by the API to access to the data category group.

-   **[getSobject()](#getsobject)**  


    Returns the object name associated with the data category group.


### getCategoryCount()

Returns the number of visible data categories in the data category group.

#### Signature

`public Integer getCategoryCount()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getDescription()

Returns the description of the data category group.

#### Signature

`public String getDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the label for the data category group used in the Salesforce user interface.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

Returns the unique name used by the API to access to the data category group.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSobject()

Returns the object name associated with the data category group.

#### Signature

`public String getSobject()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

