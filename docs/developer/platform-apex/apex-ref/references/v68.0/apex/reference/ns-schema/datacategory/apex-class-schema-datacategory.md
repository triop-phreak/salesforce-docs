---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 163f89e11c9b0d020f275bac211954d7982e6c774ab1cd4468f705c4d239dbe6
title: DataCategory Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/datacategory/apex-class-schema-datacategory.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-datacategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b2d78e685d8d38468dda07768b158e7b367db10795196b0611cf8cdb0c64935
products:
  - Salesforce Platform
---

# DataCategory Class

Represents the categories within a category group.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

The `Schema.DataCategory` object is returned by the `getTopCategories` method.

## DataCategory Methods

The following are methods for `DataCategory`. All are instance methods.

-   **[getChildCategories()](#getchildcategories)**  


    Returns a recursive object that contains the visible sub categories in the data category.

-   **[getLabel()](#getlabel)**  


    Returns the label for the data category used in the Salesforce user interface.

-   **[getName()](#getname)**  


    Returns the unique name used by the API to access to the data category.


### getChildCategories()

Returns a recursive object that contains the visible sub categories in the data category.

#### Signature

`public Schema.DataCategory getChildCategories()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DataCategory](#datacategory-class)>

### getLabel()

Returns the label for the data category used in the Salesforce user interface.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

Returns the unique name used by the API to access to the data category.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

