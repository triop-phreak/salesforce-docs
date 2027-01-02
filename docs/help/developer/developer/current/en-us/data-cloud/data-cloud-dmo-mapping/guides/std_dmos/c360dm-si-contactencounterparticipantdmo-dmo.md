---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8043fb23db941bac498000eea8d977564a086ad6d5822cde13481727f7bff8a
title: Contact Encounter Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactencounterparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactencounterparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26ae438feec3bc30b88918edd7448d422fdb67b5bfba1cfe8e6593214b8d011f
products:
  - Data 360
---
# Contact Encounter Participant DMO

## Object Properties

**Object API Name:** `ssot__ContactEncounterParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactEncounterId](#contactencounterid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [RiskLevel](#risklevel)
- [TransmissionMode](#transmissionmode)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the contact encounter participant.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactEncounterId

- **Field API Name:** `ssot__ContactEncounterId__c`
- **Data Type:** TEXT
- **Description:** Reference to the encounter the participant was part of. For example,, meeting at HQ.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactEncounterParticipant record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to the person that was participant in the encounter.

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

### RiskLevel

- **Field API Name:** `ssot__RiskLevel__c`
- **Data Type:** TEXT
- **Description:** The risk level of an individual for an infection based on their exposure to the contact encounter participant.

### TransmissionMode

- **Field API Name:** `ssot__TransmissionMode__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the contact encounter participant acquired the disease or contracted it through transmission.
