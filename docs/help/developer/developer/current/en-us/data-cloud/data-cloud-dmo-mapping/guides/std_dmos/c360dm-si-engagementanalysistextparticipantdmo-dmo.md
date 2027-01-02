---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 636322f784b1585c4c7005f59f12e18970ac72357249b885532f0d3a7d52c1b3
title: Engagement Analysis Text Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysistextparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d210040d6712f5ac662c59b3773c8b147f6c2fa3396f6f612c9df0adbdbe5a5
products:
  - Data 360
---
# Engagement Analysis Text Participant DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisTextParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **EngagementAnalysisTextId** has a FOREIGNKEY relationship with the [Engagement Analysis Text DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementAnalysisTextId](#engagementanalysistextid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementAnalysisTextId](#kq_engagementanalysistextid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantRole](#participantrole)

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

### EngagementAnalysisTextId

- **Field API Name:** `ssot__EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. EngagementAnalysisTextParticipants is the relationship name and Engagement Analysis Text is the referenced object. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementAnalysisTextParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementAnalysisTextId

- **Field API Name:** `KQ_EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAnalysisTextId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the participant associated with the record. Maximum size is 15 characters.

### ParticipantRole

- **Field API Name:** `ssot__ParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role of the participant field record id.
