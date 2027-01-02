---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf3bde0656be80df16badf4f91beaac671314906eba12f3454f51e9c68d3dd21
title: ChildRelationship Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/childrelationship/apex-class-schema-childrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-childrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 445577b8eb46f1a98d53c4c214d7c32d146e401b07af671bec66b8873945a53c
products:
  - Salesforce Platform
---

# ChildRelationship Class

Contains methods for accessing the child relationship as well as the child sObject for a parent sObject.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Example

A ChildRelationship object is returned from the sObject describe result using the `getChildRelationship` method. For example:


```apex
Schema.DescribeSObjectResult R = Account.SObjectType.getDescribe();
List<Schema.ChildRelationship> C = R.getChildRelationships(); 
```

## ChildRelationship Methods

The following are methods for `ChildRelationship`. All are instance methods.

-   **[getChildSObject()](#getchildsobject)**  


    Returns the token of the child sObject on which there is a foreign key back to the parent sObject.

-   **[getField()](#getfield)**  


    Returns the token of the field that has a foreign key back to the parent sObject.

-   **[getRelationshipName()](#getrelationshipname)**  


    Returns the name of the relationship.

-   **[isCascadeDelete()](#iscascadedelete)**  


    Returns `true` if the child object is deleted when the parent object is deleted, `false` otherwise.

-   **[isDeprecatedAndHidden()](#isdeprecatedandhidden)**  


    Reserved for future use. 

-   **[isRestrictedDelete()](#isrestricteddelete)**  


    Returns `true` if the parent object can't be deleted because it is referenced by a child object, `false` otherwise.


### getChildSObject()

Returns the token of the child sObject on which there is a foreign key back to the parent sObject.

#### Signature

`public Schema.SObjectType getChildSObject()`



#### Return Value

Type: [Schema.SObjectType](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjecttype/apex-class-schema-sobjecttype.md#sobjecttype-class)

### getField()

Returns the token of the field that has a foreign key back to the parent sObject.

#### Signature

`public Schema.SObjectField getField()`



#### Return Value

Type: [Schema.SObjectField](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjectfield/apex-class-schema-sobjectfield.md#sobjectfield-class)

### getRelationshipName()

Returns the name of the relationship.

#### Signature

`public String getRelationshipName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### isCascadeDelete()

Returns `true` if the child object is deleted when the parent object is deleted, `false` otherwise.

#### Signature

`public Boolean isCascadeDelete()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isDeprecatedAndHidden()

Reserved for future use. 

#### Signature

`public Boolean isDeprecatedAndHidden()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isRestrictedDelete()

Returns `true` if the parent object can't be deleted because it is referenced by a child object, `false` otherwise.

#### Signature

`public Boolean isRestrictedDelete()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

