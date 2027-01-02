---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1f90db37956867674556789aafd3748979c4a48ee30856a20ddc3d1030d96d9
title: AccessType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/accesstype/apex-enum-system-accesstype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-system-accesstype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4055e76954daca67639e608ecb85fec90c37e06bb62609391f9f8db1a3e900cb
products:
  - Salesforce Platform
---

# AccessType Enum

Specifies the access check type for the fields of an sObject.

## Usage

Use these enum values for the `accessCheckType` parameter of the [stripInaccessible](https://developer.salesforce.com/docs/platform/apex-ref/references/security/apex-class-system-security.md#stripinaccessibleaccesschecktype-sourcerecords-enforcerootobjectcrud) method.

## Enum Values

The following are the values of the `System.AccessType` enum.

|Value|Description|
|-----|-----------|
|`CREATABLE`|Check the fields of an sObject for create access.|
|`READABLE`|Check the fields of an sObject for read access.|
|`UPDATABLE`|Check the fields of an sObject for update access.|
|`UPSERTABLE`|Check the fields of an sObject for both insert and update access.|

