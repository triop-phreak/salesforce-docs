---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcd5bbab8baa90ede58fd62b8fbc4c6f60e79bf31a76d6f60a4ee6786be48fcf
title: Service Appointment Assigned Resource DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceappointmentassignedresourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentassignedresourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df2deec8d440d315e38a5e2e8636187d5dbd8545d98cac6697e329310f77595e
products:
  - Data 360
---
# Service Appointment Assigned Resource DMO

## Object Properties

**Object API Name:** `ssot__ServiceAppointmentAssignedResource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **WorkResourceId** has a FOREIGNKEY relationship with the [Work Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ActualTravelTimeMinutes](#actualtraveltimeminutes)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EstimatedTravelDistanceFrom](#estimatedtraveldistancefrom)
- [EstimatedTravelDistanceTo](#estimatedtraveldistanceto)
- [EstimatedTravelTimeMinutes](#estimatedtraveltimeminutes)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimaryResource](#isprimaryresource)
- [IsRequiredResource](#isrequiredresource)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_ServiceAppointmentId](#kq_serviceappointmentid)
- [KQ_WorkResourceId](#kq_workresourceid)
- [LastModifiedDate](#lastmodifieddate)
- [ServiceAppointmentId](#serviceappointmentid)
- [WorkResourceId](#workresourceid)
- [WorkResourceRole](#workresourcerole)

### ActualTravelTimeMinutes

- **Field API Name:** `ssot__ActualTravelTimeMinutes__c`
- **Data Type:** DOUBLE
- **Description:** The number of minutes that the work resource needs to travel to the assigned service appointment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstimatedTravelDistanceFrom

- **Field API Name:** `ssot__EstimatedTravelDistanceFrom__c`
- **Data Type:** DOUBLE
- **Description:** Estimated distance from last appointment to home base.

### EstimatedTravelDistanceTo

- **Field API Name:** `ssot__EstimatedTravelDistanceTo__c`
- **Data Type:** DOUBLE
- **Description:** Estimated travel distance to the next appointment.

### EstimatedTravelTimeMinutes

- **Field API Name:** `ssot__EstimatedTravelTimeMinutes__c`
- **Data Type:** DOUBLE
- **Description:** The estimated number of minutes needed for the work resource to travel to the service appointment they're assigned to.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ServiceAppointmentAssignedResource record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimaryResource

- **Field API Name:** `ssot__IsPrimaryResource__c`
- **Data Type:** TEXT
- **Description:** Indiacates if the assigned resource is primary.

### IsRequiredResource

- **Field API Name:** `ssot__IsRequiredResource__c`
- **Data Type:** TEXT
- **Description:** Indiacates if the assigned resource is required.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ServiceAppointmentId

- **Field API Name:** `KQ_ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceAppointmentId

### KQ_WorkResourceId

- **Field API Name:** `KQ_WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkResourceId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### ServiceAppointmentId

- **Field API Name:** `ssot__ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Service Appointment for which the Work Resource is assigned.

### WorkResourceId

- **Field API Name:** `ssot__WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Work Resource which is assigned against a Service Appointment.

### WorkResourceRole

- **Field API Name:** `ssot__WorkResourceRole__c`
- **Data Type:** TEXT
- **Description:** The role of the work resource in the service appointment. For example, primary, secondary.
