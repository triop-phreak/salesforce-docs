---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bdd8f61bd265f497f4399a63f95bfc376fae18b24d7cce35ac9c5c4e33c8d67
title: Event Mgmt Rule Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventmgmtrulegroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtrulegroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d49c9bc104aadd586377154f4f1dd7f0b6ff52f651d0c49bb2c1c9279ae3858
products:
  - Data 360
---
# Event Mgmt Rule Group DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventMgmtRuleGroup_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventTypeId** has a FOREIGNKEY relationship with the [Managed Event Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventtypedmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **EventMgmtStatusId** has a FOREIGNKEY relationship with the [Event Mgmt Status DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtstatusdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EventMgmtStatusId](#eventmgmtstatusid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_EventMgmtStatusId](#kq_eventmgmtstatusid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ManagedEventTypeId](#kq_managedeventtypeid)
- [LocationId](#locationid)
- [ManagedEventTypeId](#managedeventtypeid)
- [ScopeType](#scopetype)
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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Describes the purpose and scope of the rule group.

### EventMgmtStatusId

- **Field API Name:** `EventMgmtStatusId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the EventMgmtStatus record that specifies the event status or stage at which the rule group should be triggered.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the validation procedure is currently enabled for execution.

### KQ_EventMgmtStatusId

- **Field API Name:** `KQ_EventMgmtStatusId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtStatusId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ManagedEventTypeId

- **Field API Name:** `KQ_ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventTypeId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** Lookup defining the geographic or organizational scope where the rule group is applicable.

### ManagedEventTypeId

- **Field API Name:** `ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** Lookup identifying the specific event type to which the rule group applies.

### ScopeType

- **Field API Name:** `ScopeType__c`
- **Data Type:** TEXT
- **Description:** Defines the scope of the rule group.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Indicates the lifecycle state of the validation procedure (for example, Draft, Active, Inactive).
