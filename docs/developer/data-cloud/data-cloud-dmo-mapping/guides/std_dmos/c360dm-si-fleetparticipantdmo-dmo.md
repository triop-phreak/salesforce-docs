---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f263b3d4b03a9a591ef2ddfb74fa35bc10272b2630e404f4d989ec4a6b4ac578
title: Fleet Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fleetparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fleetparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 177e385365694188fbdcba3516717807306c9d12651ca6110831ff0491d2fe7f
products:
  - Data 360
---
# Fleet Participant DMO

Represents the relationship between a fleet and a participant, such as an account, a contact or a user.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FleetParticipant_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FleetId** has a FOREIGNKEY relationship with the [Fleet DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fleetdmo-dmo.md) `Id` field.
- **ParticipantRelatedRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantRelatedRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ParticipantRelatedRecordId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [FleetId](#fleetid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FleetId](#kq_fleetid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantRelatedRecordId](#kq_participantrelatedrecordid)
- [ParticipantRecordObject](#participantrecordobject)
- [ParticipantRelatedRecordId](#participantrelatedrecordid)
- [ParticipantRole](#participantrole)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective end date in the YYYY-MM-DD format.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### FleetId

- **Field API Name:** `FleetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FleetId

- **Field API Name:** `KQ_FleetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FleetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantRelatedRecordId

- **Field API Name:** `KQ_ParticipantRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantRelatedRecordId

### ParticipantRecordObject

- **Field API Name:** `ParticipantRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the participant record object.

### ParticipantRelatedRecordId

- **Field API Name:** `ParticipantRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ParticipantRole

- **Field API Name:** `ParticipantRole__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the participant role.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.
