---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee3c54e1ea79e26371577210fdd0aff364a57c6b8a1f034d16aae74f9249d40f
title: Contract Doc Version Content Doc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contractdocvercontentdocdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdocvercontentdocdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3b8c9e875a312615e769fcfc0005ca84deba84f2ad3a8d0e20640d3c438aaa4
products:
  - Data 360
---
# Contract Doc Version Content Doc DMO

## Object Properties

**Object API Name:** `ssot__ContractDocVerContentDoc__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ContractDocumentVersionId** has a FOREIGNKEY relationship with the [Contract Document Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdocumentversiondmo-dmo.md) `Id` field.
- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.
- **GroupContractDocVerContentDocId** has a FOREIGNKEY relationship with the [Contract Doc Version Content Doc DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdocvercontentdocdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentDocumentId](#contentdocumentid)
- [ContentVersionNumber](#contentversionnumber)
- [ContractDocumentVersionId](#contractdocumentversionid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocumentSourceType](#documentsourcetype)
- [GroupContractDocVerContentDocId](#groupcontractdocvercontentdocid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGeneratedDocCheckedIn](#isgenerateddoccheckedin)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_ContractDocumentVersionId](#kq_contractdocumentversionid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_GroupContractDocVerContentDocId](#kq_groupcontractdocvercontentdocid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentDocumentId

- **Field API Name:** `ssot__ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContentVersionNumber

- **Field API Name:** `ssot__ContentVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the content version number.

### ContractDocumentVersionId

- **Field API Name:** `ssot__ContractDocumentVersionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DocumentSourceType

- **Field API Name:** `ssot__DocumentSourceType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the document source type.

### GroupContractDocVerContentDocId

- **Field API Name:** `ssot__GroupContractDocVerContentDocId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGeneratedDocCheckedIn

- **Field API Name:** `ssot__IsGeneratedDocCheckedIn__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is generated doc checked in (true) or not (false).

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_ContractDocumentVersionId

- **Field API Name:** `KQ_ContractDocumentVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractDocumentVersionId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_GroupContractDocVerContentDocId

- **Field API Name:** `KQ_GroupContractDocVerContentDocId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GroupContractDocVerContentDocId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.
