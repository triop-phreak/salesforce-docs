---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bc66d3049f273af3cd34ab679c815f9db04b17accc4db287bdf1a781de7eb5e
title: Describe​DataCategoryGroupStructureResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/describedatacategorygroupstructureresult/apex-class-schema-describedatacategorygroupstructureresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-describedatacategorygroupstructureresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90292337badcbfc4f9c5d2b391df829ab186633b977d82d427091aa523a57629
products:
  - Salesforce Platform
---

# Describe​DataCategoryGroupStructureResult Class

Contains the category groups and categories associated with KnowledgeArticleVersion and Question.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `describeDataCategoryGroupStructures` method returns a list of `Schema.Describe​DataCategoryGroupStructureResult` objects containing the category groups and categories associated with the specified object.

For additional information and code examples, see [Accessing All Data Categories Associated with an sObject](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-data-categories.html).

## Example

The following is an example of how to instantiate a data category group structure describe result object:


```apex
List <DataCategoryGroupSobjectTypePair> pairs = 
      new List<DataCategoryGroupSobjectTypePair>();

DataCategoryGroupSobjectTypePair pair1 = 
      new DataCategoryGroupSobjectTypePair();
pair1.setSobject('KnowledgeArticleVersion');
pair1.setDataCategoryGroupName('Regions');

DataCategoryGroupSobjectTypePair pair2 = 
      new DataCategoryGroupSobjectTypePair();
pair2.setSobject('Questions');
pair2.setDataCategoryGroupName('Regions');

pairs.add(pair1);
pairs.add(pair2);

List<Schema.DescribeDataCategoryGroupStructureResult>results = 
      Schema.describeDataCategoryGroupStructures(pairs, true);
```

## DescribeDataCategoryGroupStructureResult Methods

The following are methods for `DescribeDataCategoryGroupStructureResult`. All are instance methods.

-   **[getDescription()](#getdescription)**  


    Returns the description of the data category group.

-   **[getLabel()](#getlabel)**  


    Returns the label for the data category group used in the Salesforce user interface.

-   **[getName()](#getname)**  


    Returns the unique name used by the API to access to the data category group.

-   **[getSobject()](#getsobject)**  


    Returns the name of object associated with the data category group.

-   **[getTopCategories()](#gettopcategories)**  


    Returns a `Schema.DataCategory` object, that contains the top categories visible depending on the user's data category group visibility settings.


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

Returns the name of object associated with the data category group.

#### Signature

`public String getSobject()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getTopCategories()

Returns a `Schema.DataCategory` object, that contains the top categories visible depending on the user's data category group visibility settings.

#### Signature

`public List<Schema.DataCategory> getTopCategories()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DataCategory](https://developer.salesforce.com/docs/platform/apex-ref/references/datacategory/apex-class-schema-datacategory.md#datacategory-class)>

#### Usage

For more information on data category group visibility, see “Data Category Visibility” in the Salesforce online help.

