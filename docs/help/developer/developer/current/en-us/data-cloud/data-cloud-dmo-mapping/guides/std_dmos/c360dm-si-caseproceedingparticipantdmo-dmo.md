---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53ff3df1ec37fcb73ed48fc1c5d19bb938fc7b9581e2e5cb817852b45739341c
title: Case Proceeding Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseproceedingparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10101fdb91f8664514f2362fecead6221ecd6fd9b88957d55c3556827b24a570
products:
  - Data 360
---
# Case Proceeding Participant DMO

## Object Properties

**Object API Name:** `ssot__CaseProceedingParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CaseProceedingId** has a FOREIGNKEY relationship with the [Case Proceeding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseproceedingdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [CaseProceedingId](#caseproceedingid)
- [CaseProceedingParticipantRole](#caseproceedingparticipantrole)
- [CaseProceedingParticipantStatus](#caseproceedingparticipantstatus)
- [CaseProceedingParticipationType](#caseproceedingparticipationtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseProceedingId](#kq_caseproceedingid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantObjectName](#participantobjectname)

### CaseProceedingId

- **Field API Name:** `ssot__CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** The case proceeding associated with the case proceeding participant record.

### CaseProceedingParticipantRole

- **Field API Name:** `ssot__CaseProceedingParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role of the participant in the case proceeding. For example, Witness, Attorney, Judge, Plaintiff, Defendant, Victim, Perpetrator.

### CaseProceedingParticipantStatus

- **Field API Name:** `ssot__CaseProceedingParticipantStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the participant in the case proceeding. For example, Active, Inactive.

### CaseProceedingParticipationType

- **Field API Name:** `ssot__CaseProceedingParticipationType__c`
- **Data Type:** TEXT
- **Description:** The type of participation by a participant in the case proceeding. For example,PresentIn Person, Virtual, Absent.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CaseProceedingParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseProceedingId

- **Field API Name:** `KQ_CaseProceedingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseProceedingId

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
- **Description:** The participant associated with the case proceeding.

### ParticipantObjectName

- **Field API Name:** `ssot__ParticipantObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the reference participant object. For example, Account, AccountContact.
