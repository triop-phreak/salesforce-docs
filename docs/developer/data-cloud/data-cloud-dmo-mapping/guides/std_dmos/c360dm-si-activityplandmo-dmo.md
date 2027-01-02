---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28df939f248ea58a9630c93327d831b8484686fcee74ea8a7b01680b650fca6c
title: Activity Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-activityplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activityplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8be9ab9698f2140befc7f0c746409c0972393eb4f08c8b0da47c3d9aaed0fbe
products:
  - Data 360
---
# Activity Plan DMO

## Object Properties

**Object API Name:** `ssot__ActivityPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TimePeriodId** has a FOREIGNKEY relationship with the [Time Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-timeperioddmo-dmo.md) `Id` field.
- **ParentRecordId** has a FOREIGNKEY relationship with the [Activity Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activityplandmo-dmo.md) `Id` field.


## Fields

- [ActivityChgRvwThresholdPct](#activitychgrvwthresholdpct)
- [AssigneeDueDate](#assigneeduedate)
- [AssigneePlanAdjEndDate](#assigneeplanadjenddate)
- [AssigneePlanAdjStartDate](#assigneeplanadjstartdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsCalculationEnabled](#iscalculationenabled)
- [KQ_Id](#kq_id)
- [KQ_ParentRecordId](#kq_parentrecordid)
- [KQ_TimePeriodId](#kq_timeperiodid)
- [Name](#name)
- [ParentRecordId](#parentrecordid)
- [ReviewerDueDate](#reviewerduedate)
- [ReviewerPlanAdjEndDate](#reviewerplanadjenddate)
- [ReviewerPlanAdjStartDate](#reviewerplanadjstartdate)
- [Status](#status)
- [TimePeriodId](#timeperiodid)
- [TotalAcctAdjThresholdPct](#totalacctadjthresholdpct)
- [TotalAcctChgThresholdPct](#totalacctchgthresholdpct)
- [TotalActvtyChgThresholdPct](#totalactvtychgthresholdpct)
- [TotalAllowAdjRequestCount](#totalallowadjrequestcount)
- [Type](#type)
- [UsageType](#usagetype)
- [WorkingDayCount](#workingdaycount)

### ActivityChgRvwThresholdPct

- **Field API Name:** `ssot__ActivityChgRvwThresholdPct__c`
- **Data Type:** DOUBLE
- **Description:** The maximum percentage an account's overall activity goal can be changed by during the review of a future Activity Plan.

### AssigneeDueDate

- **Field API Name:** `ssot__AssigneeDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The due date for the plan's assignee to review the Activity Plan.

### AssigneePlanAdjEndDate

- **Field API Name:** `ssot__AssigneePlanAdjEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the assignee must complete Activity Plan adjustments by.

### AssigneePlanAdjStartDate

- **Field API Name:** `ssot__AssigneePlanAdjStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the assignee can start making adjustments to the Activity Plan.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** Comments or observations on the Activity Plan.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** The name of the original source system name for the Activity Plan.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The primary key of the Activity Plan.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Activity Plan is active (true) or not (false).

### IsCalculationEnabled

- **Field API Name:** `ssot__IsCalculationEnabled__c`
- **Data Type:** BOOLEAN
- **Description:** Whether calculations for the Activity Plan are enabled (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentRecordId

- **Field API Name:** `KQ_ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentRecordId

### KQ_TimePeriodId

- **Field API Name:** `KQ_TimePeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TimePeriodId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Activity Plan.

### ParentRecordId

- **Field API Name:** `ssot__ParentRecordId__c`
- **Data Type:** TEXT
- **Description:** The parent activity plan for the Activity Plan.

### ReviewerDueDate

- **Field API Name:** `ssot__ReviewerDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The due date for the Activity Plan reviewer to approve any changes made by the assignee.

### ReviewerPlanAdjEndDate

- **Field API Name:** `ssot__ReviewerPlanAdjEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the approver must complete approval of the assignee's Activity Plan adjustments.

### ReviewerPlanAdjStartDate

- **Field API Name:** `ssot__ReviewerPlanAdjStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the reviewer can start approving the assignee's Activity Plan adjustments.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the Activity Plan.

### TimePeriodId

- **Field API Name:** `ssot__TimePeriodId__c`
- **Data Type:** TEXT
- **Description:** The period of the Activity Plan, for example, FY 2024.

### TotalAcctAdjThresholdPct

- **Field API Name:** `ssot__TotalAcctAdjThresholdPct__c`
- **Data Type:** DOUBLE
- **Description:** The maximum percentage by which the total number of accounts in an active Activity Plan can be changed during the adjustment phase.

### TotalAcctChgThresholdPct

- **Field API Name:** `ssot__TotalAcctChgThresholdPct__c`
- **Data Type:** DOUBLE
- **Description:** The maximum percentage by which the total number of accounts in the Activity Plan can be changed during review of a future activity plan.

### TotalActvtyChgThresholdPct

- **Field API Name:** `ssot__TotalActvtyChgThresholdPct__c`
- **Data Type:** DOUBLE
- **Description:** The maximum percentage by which the combined overall goals of all accounts in the Activity Plan can be changed during review of a future activity plan.

### TotalAllowAdjRequestCount

- **Field API Name:** `ssot__TotalAllowAdjRequestCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of approved plan adjustment requests allowed for an active Activity Plan.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the Activity Plan.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The usage type of the Activity Plan.

### WorkingDayCount

- **Field API Name:** `ssot__WorkingDayCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of working days available for the Activity Plan.
