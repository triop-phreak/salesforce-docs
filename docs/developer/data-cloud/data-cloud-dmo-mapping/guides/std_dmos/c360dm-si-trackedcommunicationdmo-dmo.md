---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ecbf67fd1dc51a49cdcf0da7b1f497ca87a5c26e8bb32d494837cdbd482d774
title: Tracked Communication DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-trackedcommunicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-trackedcommunicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a3dccd52f121b2ee52437641624e9b859c7dea64da39fc16c772c13fda2491
products:
  - Data 360
---
# Tracked Communication DMO

Represents a tracked communication record with subject and context details.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TrackedCommunication_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubjectReferenceRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ContextSourceRecordId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **RequesterRefRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CommunicatorRefRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommunicatorRefObject](#communicatorrefobject)
- [CommunicatorRefRecordId](#communicatorrefrecordid)
- [ContactId](#contactid)
- [ContextSourceObject](#contextsourceobject)
- [ContextSourceRecordId](#contextsourcerecordid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CommunicatorRefRecordId](#kq_communicatorrefrecordid)
- [KQ_ContextSourceRecordId](#kq_contextsourcerecordid)
- [KQ_Id](#kq_id)
- [KQ_RequesterRefRecordId](#kq_requesterrefrecordid)
- [KQ_SubjectReferenceRecordId](#kq_subjectreferencerecordid)
- [KQ_UserId](#kq_userid)
- [OccurrenceEndDateTime](#occurrenceenddatetime)
- [OccurrenceStartDateTime](#occurrencestartdatetime)
- [Priority](#priority)
- [RequesterRefObject](#requesterrefobject)
- [RequesterRefRecordId](#requesterrefrecordid)
- [Status](#status)
- [StatusReason](#statusreason)
- [SubjectReferenceObject](#subjectreferenceobject)
- [SubjectReferenceRecordId](#subjectreferencerecordid)
- [TrackedCommunicationName](#trackedcommunicationname)
- [Type](#type)
- [UserId](#userid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommunicatorRefObject

- **Field API Name:** `CommunicatorRefObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the communicator reference record.

### CommunicatorRefRecordId

- **Field API Name:** `CommunicatorRefRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference record for communicator of the communication.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact for whom the communication is created.

### ContextSourceObject

- **Field API Name:** `ContextSourceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the context source record.

### ContextSourceRecordId

- **Field API Name:** `ContextSourceRecordId__c`
- **Data Type:** TEXT
- **Description:** The clinical encounter that's associated with the communication.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record was created.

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CommunicatorRefRecordId

- **Field API Name:** `KQ_CommunicatorRefRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CommunicatorRefRecordId

### KQ_ContextSourceRecordId

- **Field API Name:** `KQ_ContextSourceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContextSourceRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RequesterRefRecordId

- **Field API Name:** `KQ_RequesterRefRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequesterRefRecordId

### KQ_SubjectReferenceRecordId

- **Field API Name:** `KQ_SubjectReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectReferenceRecordId

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### OccurrenceEndDateTime

- **Field API Name:** `OccurrenceEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date by when the communication is expected to be sent.

### OccurrenceStartDateTime

- **Field API Name:** `OccurrenceStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from when the communication is expected to be sent.

### Priority

- **Field API Name:** `Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the communication. Possible values are: ASAP, Routine, Stat, Urgent

### RequesterRefObject

- **Field API Name:** `RequesterRefObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the requester reference record.

### RequesterRefRecordId

- **Field API Name:** `RequesterRefRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference record for requester of the communication.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the communication.

### StatusReason

- **Field API Name:** `StatusReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the status of the communication.

### SubjectReferenceObject

- **Field API Name:** `SubjectReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the subject reference record.

### SubjectReferenceRecordId

- **Field API Name:** `SubjectReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The subject account, contact for whom the communication is created.

### TrackedCommunicationName

- **Field API Name:** `TrackedCommunicationName__c`
- **Data Type:** TEXT
- **Description:** The name of the tracked comunication record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of communication.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** The user for whom the communication is created.
