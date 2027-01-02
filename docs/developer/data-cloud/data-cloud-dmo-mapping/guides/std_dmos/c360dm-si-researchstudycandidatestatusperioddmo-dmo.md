---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02e147b9d0d041373fe5f82af55ae0c5dfc367b1e34fe1fb0d0819de96b043af
title: Research Study Candidate Status Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-researchstudycandidatestatusperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudycandidatestatusperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ebc4fcc99491c072d2c82e86dc492e0c0837c82140c4501d4994542e2c22bde
products:
  - Data 360
---
# Research Study Candidate Status Period DMO

## Object Properties

**Object API Name:** `ssot__ResearchStudyCandidateStatusPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ResearchStudyCandidateId** has a FOREIGNKEY relationship with the [Research Study Candidate DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudycandidatedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ResearchStudyCandidateId](#kq_researchstudycandidateid)
- [ResearchStudyCandidateId](#researchstudycandidateid)
- [Status](#status)
- [StatusReasonDescription](#statusreasondescription)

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

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATETIME
- **Description:** The effective end date and time of the candidate status.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATETIME
- **Description:** The effective start date and time of the candidate status.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ResearchStudyCandidateStatusPeriod record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ResearchStudyCandidateId

- **Field API Name:** `KQ_ResearchStudyCandidateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResearchStudyCandidateId

### ResearchStudyCandidateId

- **Field API Name:** `ssot__ResearchStudyCandidateId__c`
- **Data Type:** TEXT
- **Description:** The research study candidate associated with the research study candidate status period.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the candidate.

### StatusReasonDescription

- **Field API Name:** `ssot__StatusReasonDescription__c`
- **Data Type:** TEXT
- **Description:** The reason why the candidate was assigned the status.
