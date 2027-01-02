---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0205132c6181b8e450f3223fa1cc62bd4fc5b2c1f756bf1947a15de2fb8f5c4e
title: RecordUi Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-recordui-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recordui-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0a5e7774fe06e368a14143c5dcf3b5c09d022c0eca24fbc7de0064e47d4d98b
products:
  - Salesforce Platform
---

# RecordUi Class

Get picklist values by record type.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Usage

Apex methods in the `RecordUi` class can’t be used in packages that use push upgrades.

## RecordUi Methods

These methods are for `RecordUi`. All methods are static.

-   **[getPicklistValuesByRecordType(objectApiName, recordTypeId)](#getpicklistvaluesbyrecordtypeobjectapiname-recordtypeid)**  


    Get the values for all the picklist fields of a specific record type.


### `getPicklistValuesByRecordType(objectApiName, recordTypeId)`

Get the values for all the picklist fields of a specific record type.

#### API Version

66.0

#### Available to Guest Users

66.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PicklistValuesCollection getPicklistValuesByRecordType(String objectApiName, String recordTypeId)`



#### Parameters

- _objectApiName_

    - : Type: String

      API name of a [User Interface API supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm#ui_api_get_started_supported_objects).

- _recordTypeId_

    - : Type: String

      ID of a record type.

#### Return Value

Type: [`ConnectApi.PicklistValuesCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-picklist-values-collection.md)

#### Usage

This method is especially useful for getting dependent picklist values. For example, if an object has a tree of dependent picklists (Continents__c, Countries__c, Cities__c), use this method to get all the values for each picklist in one request.

**important:** This Apex method can’t be used in packages that use push upgrades.

