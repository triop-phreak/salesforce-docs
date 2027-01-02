---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df84cea31567ff0899de44052a0c422f589c8c9d072aea7711301126cdca7109
title: Case Update DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseupdatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseupdatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b80cf7226519e1910489101a0fdd3f0ffe2da6aae5b8d8ad51850d8f31764d0a
products:
  - Data 360
---
# Case Update DMO

## Object Properties

**Object API Name:** `ssot__CaseUpdate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedOwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_RelatedOwnerId](#kq_relatedownerid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PreviousUpdateDateTime](#previousupdatedatetime)
- [RelatedOwnerId](#relatedownerid)
- [RelatedOwnerObject](#relatedownerobject)
- [Status](#status)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Case associated with this record. This is a relationship field. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Case Update.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CaseUpdate record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_RelatedOwnerId

- **Field API Name:** `KQ_RelatedOwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedOwnerId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Case Update.

### PreviousUpdateDateTime

- **Field API Name:** `ssot__PreviousUpdateDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the case was last updated.

### RelatedOwnerId

- **Field API Name:** `ssot__RelatedOwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the contact who owns the case. This is a polymorphic and One to One (1:1) relationship field. CaseUpdates is the relationship name and User is the referenced object. Maximum size is 15 characters.

### RelatedOwnerObject

- **Field API Name:** `ssot__RelatedOwnerObject__c`
- **Data Type:** TEXT
- **Description:** List of objects that can act as an owner for the case Update.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the case, such as New, Closed, or Escalated. Maximum size is 255 characters.
