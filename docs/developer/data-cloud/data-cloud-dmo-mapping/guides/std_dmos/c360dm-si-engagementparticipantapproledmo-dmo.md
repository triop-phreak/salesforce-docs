---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8431c29bb3f9926e5915ac14c86cc2f47f9937485c399abcff9e3d73151a3236
title: Engagement Participant App Role DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementparticipantapproledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementparticipantapproledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1299b5893d59828dc8d647be652a1aa784d0a31a3ff76369368905f08cc96097
products:
  - Data 360
---
# Engagement Participant App Role DMO

## Object Properties

**Object API Name:** `ssot__EngagementParticipantAppRole__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Bot DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementParticipantRole](#engagementparticipantrole)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [SoftwareApplication](#softwareapplication)
- [SubjectName](#subjectname)
- [SystemModstamp](#systemmodstamp)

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

### EngagementParticipantRole

- **Field API Name:** `ssot__EngagementParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role of this participant in a conversation or engagement, such as Agent, End User, or Supervisor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementParticipantAppRole record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** A person or Bot who participated in a Conversation.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Stores the name of the entity that the ParticipantID refers to. For example, if the ParticipantId exists on the Lead object, ParticipantObject=Lead.

### SoftwareApplication

- **Field API Name:** `ssot__SoftwareApplication__c`
- **Data Type:** TEXT
- **Description:** Name or identifier of the software application associated with the record.

### SubjectName

- **Field API Name:** `ssot__SubjectName__c`
- **Data Type:** TEXT
- **Description:** Describes the purpose of the Engagement Participant App Role.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.
