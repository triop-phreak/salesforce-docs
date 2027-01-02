---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6af494eb517cf17c7684c0366c6bcba8f1f5b0e37bdee51a65e1759f5126c6a
title: Fulfillment Step DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentstepdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentstepdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a52c4e5554a053263a08da76d2c7807f63736a098098b821623840f7553a95b
products:
  - Data 360
---
# Fulfillment Step DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentStep__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssignedToId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **FulfillmentPlanId** has a FOREIGNKEY relationship with the [Fulfillment Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentplandmo-dmo.md) `Id` field.


## Fields

- [ActualCompletionDateTime](#actualcompletiondatetime)
- [ActualStartDateTime](#actualstartdatetime)
- [AssignedToId](#assignedtoid)
- [AssignedToObject](#assignedtoobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FulfillmentPlanId](#fulfillmentplanid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JeopardyIntervalNumber](#jeopardyintervalnumber)
- [JeopardyIntervalUnit](#jeopardyintervalunit)
- [JeopardyStatus](#jeopardystatus)
- [KQ_AssignedToId](#kq_assignedtoid)
- [KQ_FulfillmentPlanId](#kq_fulfillmentplanid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PlannedCompletionDateTime](#plannedcompletiondatetime)
- [PlannedStartDateTime](#plannedstartdatetime)
- [RequestedCompletionDateTime](#requestedcompletiondatetime)
- [RequestedStartDateTime](#requestedstartdatetime)
- [RetryCount](#retrycount)
- [State](#state)
- [StepType](#steptype)
- [UsageType](#usagetype)

### ActualCompletionDateTime

- **Field API Name:** `ssot__ActualCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Actual Completion Date of the Fulfillment Step.

### ActualStartDateTime

- **Field API Name:** `ssot__ActualStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Actual Start Date of the Fulfillment Step.

### AssignedToId

- **Field API Name:** `ssot__AssignedToId__c`
- **Data Type:** TEXT
- **Description:** Manual Task assignment. User or Queue/Group.

### AssignedToObject

- **Field API Name:** `ssot__AssignedToObject__c`
- **Data Type:** TEXT
- **Description:** The source of the Assigned to.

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

### FulfillmentPlanId

- **Field API Name:** `ssot__FulfillmentPlanId__c`
- **Data Type:** TEXT
- **Description:** Reference to the corresponding Fulfillment plan.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentStep record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JeopardyIntervalNumber

- **Field API Name:** `ssot__JeopardyIntervalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Jeopardy Interval of the Step.

### JeopardyIntervalUnit

- **Field API Name:** `ssot__JeopardyIntervalUnit__c`
- **Data Type:** TEXT
- **Description:** Jeopardy Risk Interval of the Step.

### JeopardyStatus

- **Field API Name:** `ssot__JeopardyStatus__c`
- **Data Type:** TEXT
- **Description:** Jeopardy Status of the Step.

### KQ_AssignedToId

- **Field API Name:** `KQ_AssignedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssignedToId

### KQ_FulfillmentPlanId

- **Field API Name:** `KQ_FulfillmentPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Fulfillment Step.

### PlannedCompletionDateTime

- **Field API Name:** `ssot__PlannedCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Estimated Complete Date/Time of the Fulfillment Step.

### PlannedStartDateTime

- **Field API Name:** `ssot__PlannedStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Estimated Start Date/Time of the Fulfillment Step.

### RequestedCompletionDateTime

- **Field API Name:** `ssot__RequestedCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** Requested Completed Time of the Fulfillment Step.

### RequestedStartDateTime

- **Field API Name:** `ssot__RequestedStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Requested Start Date/Time of the Fulfillment Step.

### RetryCount

- **Field API Name:** `ssot__RetryCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of Retry Attempts.

### State

- **Field API Name:** `ssot__State__c`
- **Data Type:** TEXT
- **Description:** Fulfillment Step State.

### StepType

- **Field API Name:** `ssot__StepType__c`
- **Data Type:** TEXT
- **Description:** Required. The type of fulfillment step. Maximum size is 15 characters.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The business vertical that uses Fulfillment Orchestration. For example, Financial Services Cloud.
