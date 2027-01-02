---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15871df93da832fcaa087fdb7a19a6438f8570a7ebe28f03590573b58f510fbd
title: Action Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-actionplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e013d06cd6c791c25d5111d6a4f68d5200bf3bddd43aacd7c11a0769771beac
products:
  - Data 360
---
# Action Plan DMO

## Object Properties

**Object API Name:** `ssot__ActionPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TargetId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Application Review DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Application Decision DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdecisiondmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecurringScheduleId** has a FOREIGNKEY relationship with the [Recurrence Schedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recurrencescheduledmo-dmo.md) `Id` field.
- **ActionPlanTemplateVersionId** has a FOREIGNKEY relationship with the [Action Plan Template Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateversiondmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Saved Application Reference DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Care Gap DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caregapdmo-dmo.md) `Id` field.
- **TargetId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [ActionPlanState](#actionplanstate)
- [ActionPlanTemplateVersionId](#actionplantemplateversionid)
- [ActionPlanType](#actionplantype)
- [ActualEndDate](#actualenddate)
- [ActualStartDate](#actualstartdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsUsingHolidayHours](#isusingholidayhours)
- [KQ_ActionPlanTemplateVersionId](#kq_actionplantemplateversionid)
- [KQ_Id](#kq_id)
- [KQ_RecurringScheduleId](#kq_recurringscheduleid)
- [KQ_TargetId](#kq_targetid)
- [Name](#name)
- [RecordCreationType](#recordcreationtype)
- [RecurringScheduleId](#recurringscheduleid)
- [ScheduleFrequencyText](#schedulefrequencytext)
- [StartDate](#startdate)
- [StatusCode](#statuscode)
- [TargetId](#targetid)
- [TargetObject](#targetobject)

### ActionPlanState

- **Field API Name:** `ssot__ActionPlanState__c`
- **Data Type:** TEXT
- **Description:** The status of work being done for the Action Plan.

### ActionPlanTemplateVersionId

- **Field API Name:** `ssot__ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** The version of the Action Plan Template that's used to create this Action Plan. The referenced Action Plan Template must be in the Published state when the Action Plan is created.

### ActionPlanType

- **Field API Name:** `ssot__ActionPlanType__c`
- **Data Type:** TEXT
- **Description:** The type of the Action Plan.

### ActualEndDate

- **Field API Name:** `ssot__ActualEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the Action Plan ended.

### ActualStartDate

- **Field API Name:** `ssot__ActualStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the Action Plan started.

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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the Action Plan is expected to end.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the ActionPlan record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsUsingHolidayHours

- **Field API Name:** `ssot__IsUsingHolidayHours__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Action Plan is using holiday hours (true) or not (false).

### KQ_ActionPlanTemplateVersionId

- **Field API Name:** `KQ_ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanTemplateVersionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RecurringScheduleId

- **Field API Name:** `KQ_RecurringScheduleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecurringScheduleId

### KQ_TargetId

- **Field API Name:** `KQ_TargetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TargetId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Action Plan.

### RecordCreationType

- **Field API Name:** `ssot__RecordCreationType__c`
- **Data Type:** TEXT
- **Description:** The type of record created for the Action Plan by recurrence.

### RecurringScheduleId

- **Field API Name:** `ssot__RecurringScheduleId__c`
- **Data Type:** TEXT
- **Description:** The recurring schedule of the Action Plan.

### ScheduleFrequencyText

- **Field API Name:** `ssot__ScheduleFrequencyText__c`
- **Data Type:** TEXT
- **Description:** The frequency of the recurrence schedule of the Action Plan.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the Action Plan is expected to start.

### StatusCode

- **Field API Name:** `ssot__StatusCode__c`
- **Data Type:** TEXT
- **Description:** The status code of the Action Plan.

### TargetId

- **Field API Name:** `ssot__TargetId__c`
- **Data Type:** TEXT
- **Description:** The parent object record that relates to this Action Plan.

### TargetObject

- **Field API Name:** `ssot__TargetObject__c`
- **Data Type:** TEXT
- **Description:** The parent object record's object that relates to this Action Plan.
