---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2cf9a602dba30b0f89de32b495b77e22872c55fb61f66ab85736799e32ed6fd
title: Service Schedule Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceschedulerequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschedulerequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c17ef13adc924539ee5f015c6b9ca5b6f39f6726f24a48b4e80d28c4b81495ec
products:
  - Data 360
---
# Service Schedule Request DMO

Represents a single execution of a scheduling-related operation initiated by the system or user. It is designed to capture and track the context, parameters, and results of optimization and scheduling actions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ServiceScheduleRequest_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **SchedulingPolicyId** has a FOREIGNKEY relationship with the [Scheduling Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-schedulingpolicydmo-dmo.md) `Id` field.
- **WorkResourceId** has a FOREIGNKEY relationship with the [Work Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.md) `Id` field.
- **ServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **ParentServiceScheduleRequestId** has a FOREIGNKEY relationship with the [Service Schedule Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschedulerequestdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FailureReasonDetailText](#failurereasondetailtext)
- [FailureReasonText](#failurereasontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAllServicesModeEnabled](#isallservicesmodeenabled)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_ParentServiceScheduleRequestId](#kq_parentserviceschedulerequestid)
- [KQ_RequesterId](#kq_requesterid)
- [KQ_SchedulingPolicyId](#kq_schedulingpolicyid)
- [KQ_ServiceAppointmentId](#kq_serviceappointmentid)
- [KQ_WorkResourceId](#kq_workresourceid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [NumberOfRequestedServiceAppointmentsCt](#numberofrequestedserviceappointmentsct)
- [NumberOfScheduledServiceAppointmentsCt](#numberofscheduledserviceappointmentsct)
- [ParentServiceScheduleRequestId](#parentserviceschedulerequestid)
- [RequesterId](#requesterid)
- [RequestSourceName](#requestsourcename)
- [RequestWindowStartDateTime](#requestwindowstartdatetime)
- [RequestWinEndDateTime](#requestwinenddatetime)
- [SchedulingPolicyId](#schedulingpolicyid)
- [ServiceAppointmentId](#serviceappointmentid)
- [ServiceScheduleRequestNumber](#serviceschedulerequestnumber)
- [ShouldConsiderServicesWithoutTerritory](#shouldconsiderserviceswithoutterritory)
- [Status](#status)
- [SystemModstamp](#systemmodstamp)
- [TransactionId](#transactionid)
- [Type](#type)
- [WorkResourceId](#workresourceid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FailureReasonDetailText

- **Field API Name:** `FailureReasonDetailText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the failure reason detail text.

### FailureReasonText

- **Field API Name:** `FailureReasonText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the failure reason text.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAllServicesModeEnabled

- **Field API Name:** `IsAllServicesModeEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is all services mode enabled (true) or not (false).

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_ParentServiceScheduleRequestId

- **Field API Name:** `KQ_ParentServiceScheduleRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentServiceScheduleRequestId

### KQ_RequesterId

- **Field API Name:** `KQ_RequesterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequesterId

### KQ_SchedulingPolicyId

- **Field API Name:** `KQ_SchedulingPolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SchedulingPolicyId

### KQ_ServiceAppointmentId

- **Field API Name:** `KQ_ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceAppointmentId

### KQ_WorkResourceId

- **Field API Name:** `KQ_WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkResourceId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### NumberOfRequestedServiceAppointmentsCt

- **Field API Name:** `NumberOfRequestedServiceAppointmentsCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the number of requested service appointments ct. Do not include currency symbols or commas.

### NumberOfScheduledServiceAppointmentsCt

- **Field API Name:** `NumberOfScheduledServiceAppointmentsCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the number of scheduled service appointments ct. Do not include currency symbols or commas.

### ParentServiceScheduleRequestId

- **Field API Name:** `ParentServiceScheduleRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RequesterId

- **Field API Name:** `RequesterId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RequestSourceName

- **Field API Name:** `RequestSourceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the request source name.

### RequestWindowStartDateTime

- **Field API Name:** `RequestWindowStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the request window start date time.

### RequestWinEndDateTime

- **Field API Name:** `RequestWinEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the request win end date time.

### SchedulingPolicyId

- **Field API Name:** `SchedulingPolicyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceAppointmentId

- **Field API Name:** `ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceScheduleRequestNumber

- **Field API Name:** `ServiceScheduleRequestNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service schedule request number.

### ShouldConsiderServicesWithoutTerritory

- **Field API Name:** `ShouldConsiderServicesWithoutTerritory__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record should consider services without territory (true) or not (false).

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.

### TransactionId

- **Field API Name:** `TransactionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of this record.

### WorkResourceId

- **Field API Name:** `WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
