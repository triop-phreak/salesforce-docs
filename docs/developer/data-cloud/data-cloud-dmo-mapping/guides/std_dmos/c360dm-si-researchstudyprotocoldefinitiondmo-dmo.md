---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79cdbd783bc7d21f68992a0dedbcef30070b948697434d1f8141921fc808a723
title: Research Study Protocol Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-researchstudyprotocoldefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudyprotocoldefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 257c7c0b45899b05e7906d429a60449725844b2f02c4a1e01d7c65ef455c64c8
products:
  - Data 360
---
# Research Study Protocol Definition DMO

## Object Properties

**Object API Name:** `ssot__ResearchStudyProtocolDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ResearchStudyId** has a FOREIGNKEY relationship with the [Research Study DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentText](#contenttext)
- [ContentType](#contenttype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ResearchStudyId](#kq_researchstudyid)
- [ResearchStudyId](#researchstudyid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentText

- **Field API Name:** `ssot__ContentText__c`
- **Data Type:** TEXT
- **Description:** The content text for the research study protocol.

### ContentType

- **Field API Name:** `ssot__ContentType__c`
- **Data Type:** TEXT
- **Description:** The type of the content stored.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ResearchStudyProtocolDefinition record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ResearchStudyId

- **Field API Name:** `KQ_ResearchStudyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResearchStudyId

### ResearchStudyId

- **Field API Name:** `ssot__ResearchStudyId__c`
- **Data Type:** TEXT
- **Description:** The research study associated with the content.
