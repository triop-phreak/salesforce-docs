---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ed3cec901efc7e03da07d4b30cab8d6912b3cc83f8b9c330d468f35d4f2cbf
title: Mng Event Capacity Rsv DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventcapacityrsvdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventcapacityrsvdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b2f4549ebb14c12349a49f8d29c7501f4bc9403eb14dde4e25445de35094e02
products:
  - Data 360
---
# Mng Event Capacity Rsv DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventCapacityRsv_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **ManagedEventSessionId** has a FOREIGNKEY relationship with the [Managed Event Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventsessiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentRegistrationCount](#currentregistrationcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventId](#kq_managedeventid)
- [KQ_ManagedEventSessionId](#kq_managedeventsessionid)
- [ManagedEventId](#managedeventid)
- [ManagedEventSessionId](#managedeventsessionid)
- [ReservedCapacityCount](#reservedcapacitycount)
- [ScopeType](#scopetype)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentRegistrationCount

- **Field API Name:** `CurrentRegistrationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of participants currently registered under a reservation.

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
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagedEventId

- **Field API Name:** `KQ_ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventId

### KQ_ManagedEventSessionId

- **Field API Name:** `KQ_ManagedEventSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventSessionId

### ManagedEventId

- **Field API Name:** `ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** The parent event to which this reservation belongs.

### ManagedEventSessionId

- **Field API Name:** `ManagedEventSessionId__c`
- **Data Type:** TEXT
- **Description:** The specific session this reservation applies to. If left blank, the reservation is scoped to the entire event.

### ReservedCapacityCount

- **Field API Name:** `ReservedCapacityCount__c`
- **Data Type:** DOUBLE
- **Description:** The total ring-fenced quota allocated to this reservation. Registrations are hard-rejected when the current registration count reaches this limit. The sum of all active reservations can't exceed the overall event or session capacity.

### ScopeType

- **Field API Name:** `ScopeType__c`
- **Data Type:** TEXT
- **Description:** Indicates whether a capacity reservation is event-scoped or session-scoped.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the reservation record in an external system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that generated the reservation.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The lifecycle state of the reservation record. Only Active reservations accept new registrations and count toward overall capacity.
