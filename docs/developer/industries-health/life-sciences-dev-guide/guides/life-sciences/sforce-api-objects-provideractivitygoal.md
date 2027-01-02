---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51799bebdca90dc3b5fe86b857cf06176f1132187e4e90a8e2b6d55558689a15
title: ProviderActivityGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-provideractivitygoal.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-provideractivitygoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bbce794d78edad4b585070af5bcfb0a4a6a6055adb42939b66282b94ae70382
products:
  - Life Sciences
---

# ProviderActivityGoal

Represents the goals for the provider accounts. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account associated with the activity goal.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### ActivityAttainmentPercentage

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the overall goal achieved by the completed activities for this account. Shows the progress towards the target.

  This field is a calculated field.

### ActivityPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The activity plan associated with the activity goal.

  This field is a relationship field.

- **Relationship Name**: ActivityPlan
- **Relationship Type**: Master-detail
- **Refers To**: ActivityPlan (the master object)

### ActivityPlanType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The type or the category of the activity plan.
- **Possible values**:

  - `AccountGoal`—Account Goal
  - `AccountGoalShared`—Account Goal Shared
  - `WeightedTerritoryGoals`—Weighted Territory Goals

### ActlNonProdtActvtyCapVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of the completed non-product activities, which is capped at a limit.

### ActualActivityCappedValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The total number of completed activities, which is capped at a limit.

  This field is a calculated field.

### ActualNonProdtActvtyValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of the completed activities that aren’t related to any product associated with this account.

### ActualProdtActvtyCapValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of the completed product-related activities, which is capped at a limit.

### ActualProductActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of the completed activities related to products within this account.

### ActvtyAttainmentCappedPct

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the overall goal achieved, which is capped at 100 percent.

  This field is a calculated field.

### AssigneeChangeReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the change in the account goal, made by the assignee, during the review stage.

### ElapsedWorkingDayCount

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The number of working days from the activity plan's start date to the current date, derived from the related activity plan. The prorated goal formulas use this value.

  This field is a calculated field.

  Available in API version 69.0 and later.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last viewed the record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the provider activity goal.

### NonProdtActvtyProratedVal

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The portion of the non-product goal adjusted for the current date within the activity plan. Shows the target value for the non-product activities considering the elapsed time.

  This field is a calculated field.

### NonProdtAttainmentCapPct

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the non-product goal achieved, which is capped at 100 percent.

  This field is a calculated field.

### NonProductAttainmentPct

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the non-product goal achieved through the completed activities. Indicates the progress towards the non-product target.

  This field is a calculated field.

### NonProductGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The target number for activities that aren't related to any products associated with this account.

### OverallGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total target number for all activities associated with the account.

### ProdtActvtyAttainmentPct

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the product-specific goal achieved through the completed activities. Indicates the progress towards the product target.

  This field is a calculated field.

### ProductActivityAtmtCapPct

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the product-specific goal achieved, which is capped at 100 percent.

  This field is a calculated field.

### ProductActvtyProratedValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The portion of the product-specific goal adjusted for the current date within the activity plan. Shows the target value for products considering the elapsed time.

  This field is a calculated field.

### ProductLevelGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The target number for activities related to the products associated with the account.

### ProratedOverallGoal

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The portion of the overall goal adjusted for the current date within the plan cycle. Shows the target value considering the elapsed time.

  This field is a calculated field.

### ReviewerChangeReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason for the change in the account goal made by the reviewer during the review stage.

### SchdNonProdtActvtyCapVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of scheduled non-product activities, which is capped at a limit.

### SchdProdtActvtyCappedValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of the scheduled product-related activities, which is capped at a certain limit.

### ScheduledActvtyCappedValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The total number of scheduled activities, which is capped at a limit.

  This field is a calculated field.

### ScheduledNonProdtActvtyVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Total value of all scheduled activities that aren’t related to any product associated with this account.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### TotalActlActvtyWeightedVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of the completed activities for this account adjusted by weights. Shows the difference in the importance of various activities.

### TotalActualActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Total number of all completed activities associated with this account.

### TotalProjectedActivityValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The projected total number of activities associated with this account. Aggregates the values of completed and scheduled activities.

  This field is a calculated field.

### TotalSchdActvtyWeightedVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of scheduled activities for this account adjusted by weights. Shows the changes in the importance of different activities.

### TotalSchdProdtActvtyValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Total value of all scheduled activities related to the products associated with this account.

### TotalScheduledActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Total number of all scheduled activities associated with this account.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderActivityGoalFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProviderActivityGoalHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
