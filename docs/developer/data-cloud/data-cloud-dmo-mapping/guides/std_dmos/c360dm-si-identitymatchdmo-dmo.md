---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b0de2f1231945c6f9fff8ce0f2c221587604392f8547f323e69e619afb5e0a0
title: Identity Match DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-identitymatchdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-identitymatchdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35f2a5cfb5e44b6bf9a6effbe7fce653a4dade89e4aff145be5e93a8b02acbdf
products:
  - Data 360
---
# Identity Match DMO

## Object Properties

**Object API Name:** `ssot__IdentityMatch__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RecordId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **MatchingRecordId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [Id](#id)
- [IdentityMatchType](#identitymatchtype)
- [IdentityMatchWeight](#identitymatchweight)
- [InternalOrganizationId](#internalorganizationid)
- [IsAMatch](#isamatch)
- [KQ_Id](#kq_id)
- [KQ_MatchingRecordId](#kq_matchingrecordid)
- [KQ_RecordId](#kq_recordid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [MatchingObject](#matchingobject)
- [MatchingRecordId](#matchingrecordid)
- [Object](#object)
- [RecordId](#recordid)
- [SystemModstamp](#systemmodstamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** Corresponding record Id from external data source system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this IdentityMatch record. Maximum size is 15 characters.

### IdentityMatchType

- **Field API Name:** `ssot__IdentityMatchType__c`
- **Data Type:** TEXT
- **Description:** Describes the scope or type of identity resolution to be used with the two instances of Data Model Object. For example Device-to-Known, or Known-to-Known.

### IdentityMatchWeight

- **Field API Name:** `ssot__IdentityMatchWeight__c`
- **Data Type:** TEXT
- **Description:** a numeric value that identifies the strength of the match defined by Identity Match Type.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAMatch

- **Field API Name:** `ssot__IsAMatch__c`
- **Data Type:** BOOLEAN
- **Description:** True if the two DMO records are not seen as matching.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MatchingRecordId

- **Field API Name:** `KQ_MatchingRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MatchingRecordId

### KQ_RecordId

- **Field API Name:** `KQ_RecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecordId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MatchingObject

- **Field API Name:** `ssot__MatchingObject__c`
- **Data Type:** TEXT
- **Description:** The name of a DMO, for example 'Individual' or 'Organization'. The record  identified by MatchingRecordId exist in this DMO or other object.

### MatchingRecordId

- **Field API Name:** `ssot__MatchingRecordId__c`
- **Data Type:** TEXT
- **Description:** Object reference ID that points to the contact into which the lead converted. This is a relationship field. Maximum size is 15 characters.

### Object

- **Field API Name:** `ssot__Object__c`
- **Data Type:** TEXT
- **Description:** The name of a DMO, for example 'Individual' or 'Organization'. The record  identified by RecordId exist in this DMO or other object.

### RecordId

- **Field API Name:** `ssot__RecordId__c`
- **Data Type:** TEXT
- **Description:** One instance of a DMO such as Individual or Organization.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.
