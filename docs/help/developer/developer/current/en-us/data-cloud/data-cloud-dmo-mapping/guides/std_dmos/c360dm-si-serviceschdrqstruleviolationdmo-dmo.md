---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4353d69584639786c1770d1081ffee81f063be184a3c02c1175836bdfb0484b7
title: Service Schd Rqst Rule Violation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceschdrqstruleviolationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschdrqstruleviolationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3f6b248e6837e77cd6861ca18df84723ade0186e200c71b9fef2380fcadd9cb
products:
  - Data 360
---
# Service Schd Rqst Rule Violation DMO

Represents the violation resulted by the service schedule request

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ServiceSchdRqstRuleViolation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ServiceScheduleRequestId** has a FOREIGNKEY relationship with the [Service Schedule Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschedulerequestdmo-dmo.md) `Id` field.
- **ServiceScheduleRqstApptId** has a FOREIGNKEY relationship with the [Service Schedule Rqst Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceschedulerqstappointmentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_ServiceScheduleRequestId](#kq_serviceschedulerequestid)
- [KQ_ServiceScheduleRqstApptId](#kq_serviceschedulerqstapptid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [ServiceScheduleRequestId](#serviceschedulerequestid)
- [ServiceScheduleRqstApptId](#serviceschedulerqstapptid)
- [SystemModstamp](#systemmodstamp)
- [ViolationDescription](#violationdescription)
- [ViolationType](#violationtype)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_ServiceScheduleRequestId

- **Field API Name:** `KQ_ServiceScheduleRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceScheduleRequestId

### KQ_ServiceScheduleRqstApptId

- **Field API Name:** `KQ_ServiceScheduleRqstApptId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceScheduleRqstApptId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### ServiceScheduleRequestId

- **Field API Name:** `ServiceScheduleRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceScheduleRqstApptId

- **Field API Name:** `ServiceScheduleRqstApptId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.

### ViolationDescription

- **Field API Name:** `ViolationDescription__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the violation description.

### ViolationType

- **Field API Name:** `ViolationType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the violation type.
