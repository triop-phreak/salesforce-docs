---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8148cc19e674aee9355f22fafa631b0212945fef7d377e225d1de4cc80e0b4ef
title: Regulatory Code DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regulatorycodedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4299e573676c16ecbc78ca95f106ab2d051a3ee5cb82eab4acabba3621907ef4
products:
  - Data 360
---
# Regulatory Code DMO

## Object Properties

**Object API Name:** `ssot__RegulatoryCode__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RegulatoryAuthorityId** has a FOREIGNKEY relationship with the [Regulatory Authority DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatoryauthoritydmo-dmo.md) `Id` field.
- **ParentRegulatoryCodeId** has a FOREIGNKEY relationship with the [Regulatory Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regulatorycodedmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDateTime](#effectivefromdatetime)
- [EffectiveToDateTime](#effectivetodatetime)
- [ExternalUrl](#externalurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentRegulatoryCodeId](#kq_parentregulatorycodeid)
- [KQ_RegulatoryAuthorityId](#kq_regulatoryauthorityid)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ParentRegulatoryCodeId](#parentregulatorycodeid)
- [RegulatoryAuthorityId](#regulatoryauthorityid)
- [RegulatoryCodeType](#regulatorycodetype)
- [Subject](#subject)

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
- **Description:** Summary of the regulatory code.

### EffectiveFromDateTime

- **Field API Name:** `ssot__EffectiveFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date from which the code is effective.

### EffectiveToDateTime

- **Field API Name:** `ssot__EffectiveToDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date by which the code is no longer valid.

### ExternalUrl

- **Field API Name:** `ssot__ExternalUrl__c`
- **Data Type:** TEXT
- **Description:** Regulatory Code violation description captured in an external system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this RegulatoryCode record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Indicates the status of the Regulatory Code.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentRegulatoryCodeId

- **Field API Name:** `KQ_ParentRegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRegulatoryCodeId

### KQ_RegulatoryAuthorityId

- **Field API Name:** `KQ_RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RegulatoryAuthorityId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the regulatory code.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The RegulatoryCode's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ParentRegulatoryCodeId

- **Field API Name:** `ssot__ParentRegulatoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent code.

### RegulatoryAuthorityId

- **Field API Name:** `ssot__RegulatoryAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Reference to the regulatory authority that defined the code.

### RegulatoryCodeType

- **Field API Name:** `ssot__RegulatoryCodeType__c`
- **Data Type:** TEXT
- **Description:** Type of the regulatory code. For example, Title, Chapter, Section.

### Subject

- **Field API Name:** `ssot__Subject__c`
- **Data Type:** TEXT
- **Description:** Short description of the regulatory code.
