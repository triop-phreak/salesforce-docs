---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b87e56352aaf53023a2b32cc0cf19beb91ee63ef5b2097fc7215eb37dd35f81d
title: Provider Activity Goal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-provideractivitygoaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-provideractivitygoaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff9208c5318b51c68a03b12c0459958a7147f7c023ef660a2b0052a3643d5212
products:
  - Data 360
---
# Provider Activity Goal DMO

## Object Properties

**Object API Name:** `ssot__ProviderActivityGoal__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ActivityPlanId** has a FOREIGNKEY relationship with the [Activity Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activityplandmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ActivityAttainmentPercentage](#activityattainmentpercentage)
- [ActivityPlanId](#activityplanid)
- [ActlNonProdtActvtyCapValueNumber](#actlnonprodtactvtycapvaluenumber)
- [ActualActivityCappedValueNumber](#actualactivitycappedvaluenumber)
- [ActualNonProdtActvtyValueNumber](#actualnonprodtactvtyvaluenumber)
- [ActualProdtActvtyCapValueNumber](#actualprodtactvtycapvaluenumber)
- [ActualProductActivityValueNumber](#actualproductactivityvaluenumber)
- [ActvtyAttainmentCappedPct](#actvtyattainmentcappedpct)
- [AssigneeChangeReasonText](#assigneechangereasontext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ActivityPlanId](#kq_activityplanid)
- [KQ_Id](#kq_id)
- [NonProdtActvtyProratedValueNumber](#nonprodtactvtyproratedvaluenumber)
- [NonProdtAttainmentCapPct](#nonprodtattainmentcappct)
- [NonProductAttainmentPct](#nonproductattainmentpct)
- [NonProductGoalNumber](#nonproductgoalnumber)
- [OverallGoalNumber](#overallgoalnumber)
- [ProdtActvtyAttainmentPct](#prodtactvtyattainmentpct)
- [ProductActivityAtmtCapPct](#productactivityatmtcappct)
- [ProductActvtyProratedValueNumber](#productactvtyproratedvaluenumber)
- [ProductLevelGoalNumber](#productlevelgoalnumber)
- [ProratedOverallGoalNumber](#proratedoverallgoalnumber)
- [ReviewerChangeReasonText](#reviewerchangereasontext)
- [SchdNonProdtActvtyCapValueNumber](#schdnonprodtactvtycapvaluenumber)
- [SchdProdtActvtyCappedValueNumber](#schdprodtactvtycappedvaluenumber)
- [ScheduledActvtyCappedValueNumber](#scheduledactvtycappedvaluenumber)
- [ScheduledNonProdtActvtyValueNumber](#schedulednonprodtactvtyvaluenumber)
- [TotalActlActvtyWeightedValueNumber](#totalactlactvtyweightedvaluenumber)
- [TotalActualActivityValueNumber](#totalactualactivityvaluenumber)
- [TotalProjectedActivityValueNumber](#totalprojectedactivityvaluenumber)
- [TotalSchdActvtyWeightedValueNumber](#totalschdactvtyweightedvaluenumber)
- [TotalSchdProdtActvtyValueNumber](#totalschdprodtactvtyvaluenumber)
- [TotalScheduledActivityValueNumber](#totalscheduledactivityvaluenumber)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Account associated with the activity goal.

### ActivityAttainmentPercentage

- **Field API Name:** `ssot__ActivityAttainmentPercentage__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the overall goal achieved by the completed activities for this account. Shows the progress towards the target.

### ActivityPlanId

- **Field API Name:** `ssot__ActivityPlanId__c`
- **Data Type:** TEXT
- **Description:** Activity Plan associated with the activity goal.

### ActlNonProdtActvtyCapValueNumber

- **Field API Name:** `ssot__ActlNonProdtActvtyCapValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total value of the completed non-product activities, which is capped at a limit.

### ActualActivityCappedValueNumber

- **Field API Name:** `ssot__ActualActivityCappedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total number of completed activities, which is capped at a limit.

### ActualNonProdtActvtyValueNumber

- **Field API Name:** `ssot__ActualNonProdtActvtyValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total value of the completed activities that aren't related to any product associated with this account.

### ActualProdtActvtyCapValueNumber

- **Field API Name:** `ssot__ActualProdtActvtyCapValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total value of the completed product-related activities, which is capped at a limit.

### ActualProductActivityValueNumber

- **Field API Name:** `ssot__ActualProductActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total value of the completed activities related to products within this account.

### ActvtyAttainmentCappedPct

- **Field API Name:** `ssot__ActvtyAttainmentCappedPct__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the overall goal achieved, which is capped at 100 percent.

### AssigneeChangeReasonText

- **Field API Name:** `ssot__AssigneeChangeReasonText__c`
- **Data Type:** TEXT
- **Description:** Reason for the change in the account goal, made by the assignee, during the review stage.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProviderActivityGoal record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ActivityPlanId

- **Field API Name:** `KQ_ActivityPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NonProdtActvtyProratedValueNumber

- **Field API Name:** `ssot__NonProdtActvtyProratedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Portion of the non-product goal adjusted for the current date within the activity plan. Shows the target value for the non-product activities considering the elapsed time.

### NonProdtAttainmentCapPct

- **Field API Name:** `ssot__NonProdtAttainmentCapPct__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the non-product goal achieved, which is capped at 100 percent.

### NonProductAttainmentPct

- **Field API Name:** `ssot__NonProductAttainmentPct__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the non-product goal achieved through the completed activities. Indicates the progress towards the non-product target.

### NonProductGoalNumber

- **Field API Name:** `ssot__NonProductGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Target number for activities that aren't related to any products associated with this account.

### OverallGoalNumber

- **Field API Name:** `ssot__OverallGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total target number for all activities associated with the account.

### ProdtActvtyAttainmentPct

- **Field API Name:** `ssot__ProdtActvtyAttainmentPct__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the product-specific goal achieved through the completed activities. Indicates the progress towards the product target.

### ProductActivityAtmtCapPct

- **Field API Name:** `ssot__ProductActivityAtmtCapPct__c`
- **Data Type:** DOUBLE
- **Description:** Stores the percentage of the product-specific goal achieved, which is capped at 100 percent.

### ProductActvtyProratedValueNumber

- **Field API Name:** `ssot__ProductActvtyProratedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Portion of the product-specific goal adjusted for the current date within the activity plan. Shows the target value for products considering the elapsed time.

### ProductLevelGoalNumber

- **Field API Name:** `ssot__ProductLevelGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Target number for activities related to the products associated with the account.

### ProratedOverallGoalNumber

- **Field API Name:** `ssot__ProratedOverallGoalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Portion of the overall goal adjusted for the current date within the plan cycle. Shows the target value considering the elapsed time.

### ReviewerChangeReasonText

- **Field API Name:** `ssot__ReviewerChangeReasonText__c`
- **Data Type:** TEXT
- **Description:** Reason for the change in the account goal made by the reviewer during the review stage.

### SchdNonProdtActvtyCapValueNumber

- **Field API Name:** `ssot__SchdNonProdtActvtyCapValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total value of scheduled non-product activities, which is capped at a limit.

### SchdProdtActvtyCappedValueNumber

- **Field API Name:** `ssot__SchdProdtActvtyCappedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total value of the scheduled product-related activities, which is capped at a certain limit.

### ScheduledActvtyCappedValueNumber

- **Field API Name:** `ssot__ScheduledActvtyCappedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total number of scheduled activities, which is capped at a limit.

### ScheduledNonProdtActvtyValueNumber

- **Field API Name:** `ssot__ScheduledNonProdtActvtyValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total value of all scheduled activities that aren't related to any product associated with this account.

### TotalActlActvtyWeightedValueNumber

- **Field API Name:** `ssot__TotalActlActvtyWeightedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total value of the completed activities for this account adjusted by weights. Shows the difference in the importance of various activities.

### TotalActualActivityValueNumber

- **Field API Name:** `ssot__TotalActualActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total number of all completed activities associated with this account.

### TotalProjectedActivityValueNumber

- **Field API Name:** `ssot__TotalProjectedActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Projected total number of activities associated with this account. Aggregates the values of completed and scheduled activities.

### TotalSchdActvtyWeightedValueNumber

- **Field API Name:** `ssot__TotalSchdActvtyWeightedValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The total value of scheduled activities for this account adjusted by weights. Shows the changes in the importance of different activities.

### TotalSchdProdtActvtyValueNumber

- **Field API Name:** `ssot__TotalSchdProdtActvtyValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total value of all scheduled activities related to the products associated with this account.

### TotalScheduledActivityValueNumber

- **Field API Name:** `ssot__TotalScheduledActivityValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total number of all scheduled activities associated with this account.
