---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50590b5a9406afb360e3b5ce01cf478bfb7dc93d086de9b86cb3f443b5321df8
title: Event Mgmt Participant Type Role Map DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventmgmtparticipanttyperolemapdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtparticipanttyperolemapdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a53390b1007ec05375cb0263d53c5dd065805cae0639b955916f3324f9736341
products:
  - Data 360
---
# Event Mgmt Participant Type Role Map DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventMgmtParticipantTypeRoleMap_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EventMgmtParticipantTypeId** has a FOREIGNKEY relationship with the [Event Management Participant Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmanagementparticipanttypedmo-dmo.md) `Id` field.
- **EventMgmtParticipantRoleId** has a FOREIGNKEY relationship with the [Event Mgmt Participant Role DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtparticipantroledmo-dmo.md) `Id` field.
- **ManagedEventTypeId** has a FOREIGNKEY relationship with the [Managed Event Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventtypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EventMgmtParticipantRoleId](#eventmgmtparticipantroleid)
- [EventMgmtParticipantTypeId](#eventmgmtparticipanttypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_EventMgmtParticipantRoleId](#kq_eventmgmtparticipantroleid)
- [KQ_EventMgmtParticipantTypeId](#kq_eventmgmtparticipanttypeid)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventTypeId](#kq_managedeventtypeid)
- [ManagedEventTypeId](#managedeventtypeid)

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

### EventMgmtParticipantRoleId

- **Field API Name:** `EventMgmtParticipantRoleId__c`
- **Data Type:** TEXT
- **Description:** Reference to the participant role that defines the responsibility or function of the participant within the event.

### EventMgmtParticipantTypeId

- **Field API Name:** `EventMgmtParticipantTypeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the participant type that defines the classification of the participant.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the event management participant type role mapping.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the participant type and role mapping is currently active.

### KQ_EventMgmtParticipantRoleId

- **Field API Name:** `KQ_EventMgmtParticipantRoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtParticipantRoleId

### KQ_EventMgmtParticipantTypeId

- **Field API Name:** `KQ_EventMgmtParticipantTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtParticipantTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagedEventTypeId

- **Field API Name:** `KQ_ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventTypeId

### ManagedEventTypeId

- **Field API Name:** `ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the managed event type for which the participant type and role combination is allowed.
