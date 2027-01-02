---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71bcd44743abd05367a4aea7f21a8a8fb71dcd8f9a03e11448f022c131e0f572
title: RecordTypeInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-schema/recordtypeinfo/apex-class-schema-recordtypeinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-schema-recordtypeinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14ce79f2632565592497d2ccd0961ebc86f9b6aa804753e81bf3f43d31fd63df
products:
  - Salesforce Platform
---

# RecordTypeInfo Class

Contains methods for accessing record type information for an sObject with associated record types.

## Namespace

[Schema](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-schema.md)

## Usage

A RecordTypeInfo object is returned from the sObject describe result using the `getRecordTypeInfos` method. For example:


```apex
Schema.DescribeSObjectResult R = Account.SObjectType.getDescribe();
List<Schema.RecordTypeInfo> RT = R.getRecordTypeInfos();
```

In addition to the `getRecordTypeInfos` method, you can use the `getRecordTypeInfosById` and the `getRecordTypeInfosByName` methods. These methods return maps that associate RecordTypeInfo with record IDs and record labels, respectively.

## Example

The following example assumes at least one record type has been created for the Account object:


```apex
RecordType rt = [SELECT Id,Name FROM RecordType WHERE SobjectType='Account' WITH USER_MODE LIMIT 1];
Schema.DescribeSObjectResult d = Schema.SObjectType.Account; 
Map<Id,Schema.RecordTypeInfo> rtMapById = d.getRecordTypeInfosById();
Schema.RecordTypeInfo rtById =  rtMapById.get(rt.id);
Map<String,Schema.RecordTypeInfo> rtMapByName = d.getRecordTypeInfosByName();
Schema.RecordTypeInfo rtByName =  rtMapByName.get(rt.name);
Assert.areEqual(rtById,rtByName);

```

## RecordTypeInfo Methods

The following are methods for `RecordTypeInfo`. All are instance methods.

-   **[getDeveloperName()](#getdevelopername)**  


    Returns the developer name for this record type.

-   **[getName()](#getname)**  


    Returns the UI label of this record type. The label can be translated into any language that Salesforce supports.

-   **[getRecordTypeId()](#getrecordtypeid)**  


    Returns the ID of this record type.

-   **[isActive()](#isactive)**  


    Returns `true` if this record type is active, `false` otherwise.

-   **[isAvailable()](#isavailable)**  


    Returns `true` if this record type is available to the current user, `false` otherwise. Use this method to display a list of available record types to the user when he or she is creating a new record.

-   **[isDefaultRecordTypeMapping()](#isdefaultrecordtypemapping)**  


    Returns `true` if this is the default record type for the user, `false` otherwise.

-   **[isMaster()](#ismaster)**  


    Returns `true` if this is the master record type and `false` otherwise. The master record type is the default record type that’s used when a record has no custom record type associated with it.


### getDeveloperName()

Returns the developer name for this record type.

#### Signature

`public String getDeveloperName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

Returns the UI label of this record type. The label can be translated into any language that Salesforce supports.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getRecordTypeId()

Returns the ID of this record type.

#### Signature

`public ID getRecordTypeId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### isActive()

Returns `true` if this record type is active, `false` otherwise.

#### Signature

`public Boolean isActive()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isAvailable()

Returns `true` if this record type is available to the current user, `false` otherwise. Use this method to display a list of available record types to the user when he or she is creating a new record.

#### Signature

`public Boolean isAvailable()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isDefaultRecordTypeMapping()

Returns `true` if this is the default record type for the user, `false` otherwise.

#### Signature

`public Boolean isDefaultRecordTypeMapping()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isMaster()

Returns `true` if this is the master record type and `false` otherwise. The master record type is the default record type that’s used when a record has no custom record type associated with it.

#### Signature

`public Boolean isMaster()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

