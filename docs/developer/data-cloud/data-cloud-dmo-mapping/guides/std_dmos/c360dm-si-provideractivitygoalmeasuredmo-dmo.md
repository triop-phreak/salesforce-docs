---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bbffa9dc9046745974a1568bfebbf2bee4df33f40cb192ad8de2daf9103f519
title: Provider Activity Goal Measure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-provideractivitygoalmeasuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-provideractivitygoalmeasuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d47ac6ba26170f59910200a55dca038a425c51e0b38a6f4c2356e90eab103c6
products:
  - Data 360
---
# Provider Activity Goal Measure DMO

## Object Properties

**Object API Name:** `ssot__ProviderActivityGoalMeasure__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderActivityPlanGoalId** has a FOREIGNKEY relationship with the [Provider Activity Goal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-provideractivitygoaldmo-dmo.md) `Id` field.
- **ProviderActivityMeasureTypeId** has a FOREIGNKEY relationship with the [Provider Activity Measure Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-provideractivitymeasuretypedmo-dmo.md) `Id` field.


## Fields

- [ActivityAttainmentPercentage](#activityattainmentpercentage)
- [ActivityProratedAtmtGoalNumber](#activityproratedatmtgoalnumber)
- [ActivityProratedGoalNumber](#activityproratedgoalnumber)
- [ActivityWeightValueNumber](#activityweightvaluenumber)
- [ActualActivityCappedValueNumber](#actualactivitycappedvaluenumber)
- [ActualActivityWeightedValueNumber](#actualactivityweightedvaluenumber)
- [ActvtyAtmtDifferenceValueNumber](#actvtyatmtdifferencevaluenumber)
- [ActvtyAttainmentCappedPct](#actvtyattainmentcappedpct)
- [AdjustedOverallGoalNumber](#adjustedoverallgoalnumber)
- [AssigneeGoalNumber](#assigneegoalnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpectedActvtyPrrtAtmtValNumber](#expectedactvtyprrtatmtvalnumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsProductWeightagePopulated](#isproductweightagepopulated)
- [IsSuggestedActivity](#issuggestedactivity)
- [KQ_Id](#kq_id)
- [KQ_ProviderActivityMeasureTypeId](#kq_provideractivitymeasuretypeid)
- [KQ_ProviderActivityPlanGoalId](#kq_provideractivityplangoalid)
- [LastProcessingDateTime](#lastprocessingdatetime)
- [Name](#name)
- [OverallGoalNumber](#overallgoalnumber)
- [ProcessingJobIdentifier](#processingjobidentifier)
- [ProductListText](#productlisttext)
- [ProviderActivityMeasureTypeId](#provideractivitymeasuretypeid)
- [ProviderActivityPlanGoalId](#provideractivityplangoalid)
- [ReviewerGoalNumber](#reviewergoalnumber)
- [SchdTotalProdtActvtyWtValNumber](#schdtotalprodtactvtywtvalnumber)
- [ScheduledActvtyCappedValueNumber](#scheduledactvtycappedvaluenumber)
- [ScheduledActvtyWeightedValNumber](#scheduledactvtyweightedvalnumber)
- [TotalActlProdtActvtyWtValNumber](#totalactlprodtactvtywtvalnumber)
- [TotalActualActivityValueNumber](#totalactualactivityvaluenumber)
- [TotalProjActvtyCappedValueNumber](#totalprojactvtycappedvaluenumber)
- [TotalProjectedActivityValueNumber](#totalprojectedactivityvaluenumber)
- [TotalScheduledActivityValueNumber](#totalscheduledactivityvaluenumber)

### ActivityAttainmentPercentage

- **Field API Name:** `ssot__ActivityAttainmentPercentage__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the activity goal that was attained.

### ActivityProratedAtmtGoalNumber

- **Field API Name:** `ssot__ActivityProratedAtmtGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The portion of the attained goal adjusted for the current date within the plan cycle. Shows the target goal considering the elapsed time.

### ActivityProratedGoalNumber

- **Field API Name:** `ssot__ActivityProratedGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The activity goal attainment that's  capped at 100 percent.

### ActivityWeightValueNumber

- **Field API Name:** `ssot__ActivityWeightValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Stores the weightage of the activity.

### ActualActivityCappedValueNumber

- **Field API Name:** `ssot__ActualActivityCappedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The capped count of actual activities.

### ActualActivityWeightedValueNumber

- **Field API Name:** `ssot__ActualActivityWeightedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Stores the weighted value of all actual activities.

### ActvtyAtmtDifferenceValueNumber

- **Field API Name:** `ssot__ActvtyAtmtDifferenceValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The difference between the Expected and Actual Attainment of what was completed against the Goal.

### ActvtyAttainmentCappedPct

- **Field API Name:** `ssot__ActvtyAttainmentCappedPct__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the activity goal that was attained, capped at 100 percent.

### AdjustedOverallGoalNumber

- **Field API Name:** `ssot__AdjustedOverallGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Stores the adjusted overall activity goal.

### AssigneeGoalNumber

- **Field API Name:** `ssot__AssigneeGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Assignee's activity goals set by the reviewer.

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

### ExpectedActvtyPrrtAtmtValNumber

- **Field API Name:** `ssot__ExpectedActvtyPrrtAtmtValNumber__c`
- **Data Type:** DOUBLE
- **Description:** The portion of the goal expected to be attained by the current date within the activity plan cycle.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProviderActivityGoalMeasure record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsProductWeightagePopulated

- **Field API Name:** `ssot__IsProductWeightagePopulated__c`
- **Data Type:** BOOLEAN
- **Description:** Whether products weightage is populated.

### IsSuggestedActivity

- **Field API Name:** `ssot__IsSuggestedActivity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the activity plan is suggested to the account without a goal.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProviderActivityMeasureTypeId

- **Field API Name:** `KQ_ProviderActivityMeasureTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderActivityMeasureTypeId

### KQ_ProviderActivityPlanGoalId

- **Field API Name:** `KQ_ProviderActivityPlanGoalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderActivityPlanGoalId

### LastProcessingDateTime

- **Field API Name:** `ssot__LastProcessingDateTime__c`
- **Data Type:** DATETIME
- **Description:** Stores the latest date when the activity plan calculation job was run.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the provider activity goal measure.

### OverallGoalNumber

- **Field API Name:** `ssot__OverallGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** The overall goal for the provider activity.

### ProcessingJobIdentifier

- **Field API Name:** `ssot__ProcessingJobIdentifier__c`
- **Data Type:** TEXT
- **Description:** Stores the unique identifier for the activity plan calculation jobs.

### ProductListText

- **Field API Name:** `ssot__ProductListText__c`
- **Data Type:** TEXT
- **Description:** List of products included in the activity plan.

### ProviderActivityMeasureTypeId

- **Field API Name:** `ssot__ProviderActivityMeasureTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of the provider activity goal measure.

### ProviderActivityPlanGoalId

- **Field API Name:** `ssot__ProviderActivityPlanGoalId__c`
- **Data Type:** TEXT
- **Description:** The activity goal associated with the provider activity goal measure.

### ReviewerGoalNumber

- **Field API Name:** `ssot__ReviewerGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Assignee's activity goals set by the assignee.

### SchdTotalProdtActvtyWtValNumber

- **Field API Name:** `ssot__SchdTotalProdtActvtyWtValNumber__c`
- **Data Type:** DOUBLE
- **Description:** Stores the weighted value for all scheduled activities associated with the products.

### ScheduledActvtyCappedValueNumber

- **Field API Name:** `ssot__ScheduledActvtyCappedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The capped count of scheduled activities.

### ScheduledActvtyWeightedValNumber

- **Field API Name:** `ssot__ScheduledActvtyWeightedValNumber__c`
- **Data Type:** DOUBLE
- **Description:** Stores the weighted value of all scheduled activities.

### TotalActlProdtActvtyWtValNumber

- **Field API Name:** `ssot__TotalActlProdtActvtyWtValNumber__c`
- **Data Type:** DOUBLE
- **Description:** Stores the weighted value for all actual activities associated with the products.

### TotalActualActivityValueNumber

- **Field API Name:** `ssot__TotalActualActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total number of actual activities.

### TotalProjActvtyCappedValueNumber

- **Field API Name:** `ssot__TotalProjActvtyCappedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The capped number of projected activities, which include actual and scheduled activities.

### TotalProjectedActivityValueNumber

- **Field API Name:** `ssot__TotalProjectedActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total number of projected activities, which include actual and scheduled activities.

### TotalScheduledActivityValueNumber

- **Field API Name:** `ssot__TotalScheduledActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total number of scheduled activities.
