---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 726811d56b1747b62d370538c717e0645a155f44d2fbf67851aa0ecf840c50b9
title: Complaint Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-complaintparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d57cfb2e12276b80968335ce99654015c55e122ceefd36f319975999236e702e
products:
  - Data 360
---
# Complaint Participant DMO

## Object Properties

**Object API Name:** `ssot__ComplaintParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ComplaintId** has a FOREIGNKEY relationship with the [Complaint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ComplaintId](#complaintid)
- [ComplaintParticipantRole](#complaintparticipantrole)
- [ComplaintParticipantStatus](#complaintparticipantstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ComplaintId](#kq_complaintid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ComplaintId

- **Field API Name:** `ssot__ComplaintId__c`
- **Data Type:** TEXT
- **Description:** The complaint associated with the participant.

### ComplaintParticipantRole

- **Field API Name:** `ssot__ComplaintParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role of the complaint participant. For example, Victim, Perpetrator, Observer, Reporter.

### ComplaintParticipantStatus

- **Field API Name:** `ssot__ComplaintParticipantStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the complaint participant. For example, Active, Inactive.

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
- **Description:** A unique, system-generated identifier for this ComplaintParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ComplaintId

- **Field API Name:** `KQ_ComplaintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComplaintId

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
- **Description:** The account or contact associated with the public complaint.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Name of the participant object For example, Account, AccountContact.
