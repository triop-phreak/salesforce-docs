---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f6f634b95ae2f6f2e2f395a67802991037d638bf0842cf4a6618f540cc0560d
title: Case Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caseparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caseparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7137ed6f675ee05cf169899e96c3c15051a8b6e37f2dbfebeac26ec2743be8c5
products:
  - Data 360
---
# Case Participant DMO

## Object Properties

**Object API Name:** `ssot__CaseParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [AuthorizationProof](#authorizationproof)
- [CaseId](#caseid)
- [CaseParticipantRole](#caseparticipantrole)
- [CaseParticipantStatus](#caseparticipantstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [PreferredCommunicationMode](#preferredcommunicationmode)
- [PreferredContactEndTime](#preferredcontactendtime)
- [PreferredContactStartTime](#preferredcontactstarttime)

### AuthorizationProof

- **Field API Name:** `ssot__AuthorizationProof__c`
- **Data Type:** TEXT
- **Description:** How the participant communicated their consent. This field is available in API version 58.0 and later.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the case participant record.

### CaseParticipantRole

- **Field API Name:** `ssot__CaseParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role of the case participant. For example, Victim, Observer, Lawyer, Perpetrator, InspectionOfficer, Complainant, ComplainantRepresentative.

### CaseParticipantStatus

- **Field API Name:** `ssot__CaseParticipantStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the case participant. For example, Active, Inactive.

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
- **Description:** A unique, system-generated identifier for this CaseParticipant record. Maximum size is 15 characters.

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

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant associated with the case participant record.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Name of the participant object For example, Account, AccountContact.

### PreferredCommunicationMode

- **Field API Name:** `ssot__PreferredCommunicationMode__c`
- **Data Type:** TEXT
- **Description:** How the participant prefers to receive messages. This field is available in API version 58.0 and later.

### PreferredContactEndTime

- **Field API Name:** `ssot__PreferredContactEndTime__c`
- **Data Type:** DATETIME
- **Description:** The time until when the customer is available to take the call.

### PreferredContactStartTime

- **Field API Name:** `ssot__PreferredContactStartTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the customer is available to take the call.
