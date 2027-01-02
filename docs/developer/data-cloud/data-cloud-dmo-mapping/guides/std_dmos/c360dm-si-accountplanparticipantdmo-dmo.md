---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8908776a7e37b1afdd747701de1d6fccd0be81a97e26eaf4d0dec2c2ed69616
title: Account Plan Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5298cb610baad6ccfd145782acdd399342828064df6f4327e4d910ef6c395323
products:
  - Data 360
---
# Account Plan Participant DMO

This entity represents the team members participating in the account plan. These members are responsible for executing tasks and tactics to achieve the plan's defined objectives.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanParticipant_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.
- **ParticipantRecordId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParticipantRecordId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanId](#accountplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanId](#kq_accountplanid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantRecordId](#kq_participantrecordid)
- [ParticipantObject](#participantobject)
- [ParticipantRecordId](#participantrecordid)
- [ParticipantRoleText](#participantroletext)

### AccountPlanId

- **Field API Name:** `AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountPlanId

- **Field API Name:** `KQ_AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantRecordId

- **Field API Name:** `KQ_ParticipantRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantRecordId

### ParticipantObject

- **Field API Name:** `ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the participant object.

### ParticipantRecordId

- **Field API Name:** `ParticipantRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ParticipantRoleText

- **Field API Name:** `ParticipantRoleText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the participant role text.
