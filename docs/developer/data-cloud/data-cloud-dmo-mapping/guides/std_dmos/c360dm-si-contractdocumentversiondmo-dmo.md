---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e9964a26c3784d0ba56dfe5352853be5e2c178f2ba481857d68319aec4c8f13
title: Contract Document Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contractdocumentversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdocumentversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75435545eb4120ebb7d781f357777df001c6eadbbfa0cda9c423bc3d0a8d2f51
products:
  - Data 360
---
# Contract Document Version DMO

## Object Properties

**Object API Name:** `ssot__ContractDocumentVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LockedBy** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractDocumentTemplateId](#contractdocumenttemplateid)
- [ContractDocumentVersionStatus](#contractdocumentversionstatus)
- [ContractDocumentVersionText](#contractdocumentversiontext)
- [ContractId](#contractid)
- [CreatedByFullName](#createdbyfullname)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [CreationProcessType](#creationprocesstype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DocConversionResourceName](#docconversionresourcename)
- [HasNewTemplateVersionAvl](#hasnewtemplateversionavl)
- [HasReconRedlinedSection](#hasreconredlinedsection)
- [HasRedlinedSection](#hasredlinedsection)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDocumentVersionLocked](#isdocumentversionlocked)
- [IsLockedByCurrentUser](#islockedbycurrentuser)
- [IsSectionInfoStoredInDoc](#issectioninfostoredindoc)
- [IsStateMdlTrnstBypassed](#isstatemdltrnstbypassed)
- [KQ_ContractId](#kq_contractid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_LockedBy](#kq_lockedby)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LockedBy](#lockedby)
- [LockedByUserName](#lockedbyusername)
- [LockType](#locktype)
- [Name](#name)
- [NonStandardSectionCount](#nonstandardsectioncount)
- [ReconRedlinedSectionCount](#reconredlinedsectioncount)
- [RedlinedSectionCount](#redlinedsectioncount)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractDocumentTemplateId

- **Field API Name:** `ssot__ContractDocumentTemplateId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContractDocumentVersionStatus

- **Field API Name:** `ssot__ContractDocumentVersionStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the contract document version status.

### ContractDocumentVersionText

- **Field API Name:** `ssot__ContractDocumentVersionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the contract document version text.

### ContractId

- **Field API Name:** `ssot__ContractId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedByFullName

- **Field API Name:** `ssot__CreatedByFullName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the created by full name.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CreationProcessType

- **Field API Name:** `ssot__CreationProcessType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the creation process type.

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
- **Description:** Description of this record.

### DocConversionResourceName

- **Field API Name:** `ssot__DocConversionResourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the doc conversion resource name.

### HasNewTemplateVersionAvl

- **Field API Name:** `ssot__HasNewTemplateVersionAvl__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record has new template version avl (true) or not (false).

### HasReconRedlinedSection

- **Field API Name:** `ssot__HasReconRedlinedSection__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record has recon redlined section (true) or not (false).

### HasRedlinedSection

- **Field API Name:** `ssot__HasRedlinedSection__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record has redlined section (true) or not (false).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDocumentVersionLocked

- **Field API Name:** `ssot__IsDocumentVersionLocked__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is document version locked (true) or not (false).

### IsLockedByCurrentUser

- **Field API Name:** `ssot__IsLockedByCurrentUser__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is locked by current user (true) or not (false).

### IsSectionInfoStoredInDoc

- **Field API Name:** `ssot__IsSectionInfoStoredInDoc__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is section info stored in doc (true) or not (false).

### IsStateMdlTrnstBypassed

- **Field API Name:** `ssot__IsStateMdlTrnstBypassed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is state mdl trnst bypassed (true) or not (false).

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_LockedBy

- **Field API Name:** `KQ_LockedBy__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LockedBy

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LockedBy

- **Field API Name:** `ssot__LockedBy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the locked by.

### LockedByUserName

- **Field API Name:** `ssot__LockedByUserName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the locked by user name.

### LockType

- **Field API Name:** `ssot__LockType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the lock type.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NonStandardSectionCount

- **Field API Name:** `ssot__NonStandardSectionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of non standard sections for this record.

### ReconRedlinedSectionCount

- **Field API Name:** `ssot__ReconRedlinedSectionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of recon redlined sections for this record.

### RedlinedSectionCount

- **Field API Name:** `ssot__RedlinedSectionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of redlined sections for this record.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version number associated with the record or object.
