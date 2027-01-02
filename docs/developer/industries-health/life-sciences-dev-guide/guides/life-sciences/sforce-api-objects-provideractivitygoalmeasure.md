---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d806e02546dd2c1bf63f0ae4cdd5a1d6650584b2e5d259d757ab3e859253bf4f
title: ProviderActivityGoalMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-provideractivitygoalmeasure.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-provideractivitygoalmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9850b889ef635ba7f736991b7d2ec9afa05e0095b944fba710ceaa7df539875
products:
  - Life Sciences
---

# ProviderActivityGoalMeasure

Represents the goal measurement for an activity type. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityAttainmentPercentage

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the activity goal that has been attained.

  This field is a calculated field.

### ActivityProratedAtmtGoal

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The portion of the attained goal adjusted for the current date within the plan cycle. Shows the target goal considering the elapsed time.

  This field is a calculated field.

### ActivityProratedGoal

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The activity goal attainment that is capped at 100 percent.

  This field is a calculated field.

### ActivityWeightValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Stores the weightage of the activity.

### ActualActivityCappedValue

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The capped count of actual activities.

  This field is a calculated field.

### ActualActivityWeightedValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the weighted value of all actual activities.

  This field is a calculated field.

### ActualExpenseAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of money that's already expensed for one or more activities.

### ActvPlnPrvdActvMeasTyp

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The measure type that's included for the related activity plan.

  This field is a relationship field.

  Available in API version 69.0 and later.

- **Relationship Name**: ActvPlnPrvdActvMeasTyp
- **Refers To**: ActvPlnPrvdActvMeasTyp

### ActvtyAtmtDifferenceValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The difference between the Expected and Actual Attainment of what has been completed against the Goal.

  This field is a calculated field.

### ActvtyAttainmentCappedPct

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the percentage of the activity goal that has been attained, capped at 100 percent.

  This field is a calculated field.

### AdditionalInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Provides context for how an account's planned activity is used.

### AdjustedOverallGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Stores the adjusted overall activity goal.

### AssigneeGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Assignee's activity goals set by the reviewer.

### CommittedExpenseAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of money that's approved for one or more activities.

### ElapsedWorkingDayCount

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The number of working days from the activity plan's start date to the current date, derived from the related activity plan. The prorated goal formulas use this value.

  This field is a calculated field.

  Available in API version 69.0 and later.

### EstimatedExpenseAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of money that's estimated to be spent for one or more activities.

### ExpectedActvtyPrrtAtmtVal

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The portion of the goal expected to be attained by the current date within the activity plan cycle.

  This field is a calculated field.

### GoalAdjustmentType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of adjustment requested for the activity goal.

### IsProductWeightagePopulated

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether product weightage is populated.
- **Default value**: `false`

### IsSuggestedActivity

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Determines whether the activity plan is suggested to the account without a goal.
- **Default value**: `false`

### LastProcessingDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Stores the latest date when the activity plan calculation job was run.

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
- **Description**: The name of the provider activity goal measure.

### OverallGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The overall goal for the provider activity.

### ProcessingJobIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Stores the unique identifier for the activity plan calculation jobs.

### ProductList

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: List of products included in the activity plan.

### ProviderActivityGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The activity goal associated with the provider activity goal measure.

  This field is a relationship field.

- **Relationship Name**: ProviderActivityGoal
- **Relationship Type**: Master-detail
- **Refers To**: ProviderActivityGoal (the master object)

### ProviderActivityMeasureTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The type of the provider activity goal measure.

  This field is a relationship field.

- **Relationship Name**: ProviderActivityMeasureType
- **Refers To**: ProviderActivityMeasureType

### ReviewerGoal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Assignee's activity goals set by the assignee.

### SchdTotalProdtActvtyWtVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Stores the weighted value for all scheduled activities associated with the products.

### ScheduledActvtyCappedValue

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The capped count of scheduled activities.

  This field is a calculated field.

### ScheduledActvtyWeightedVal

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: Stores the weighted value of all scheduled activities.

  This field is a calculated field.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### TotalActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of utilized activities for an account in a plan cycle.

### TotalActlProdtActvtyWtVal

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Stores the weighted value for all actual activities associated with the products.

### TotalActualActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of actual activities.

### TotalCommittedActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of planned or scheduled activities for an account.

### TotalExpenseAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total amount of money spent, approved, and estimated to be spent for an account.

### TotalProjActvtyCappedValue

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The capped number of projected activities, which include actual and scheduled activities.

  This field is a calculated field.

### TotalProjectedActivityValue

- **Type**: double
- **Properties**: Filter, Nillable, Sort
- **Description**: The total number of projected activities, which include actual and scheduled activities.

  This field is a calculated field.

### TotalScheduledActivityValue

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of scheduled activities.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Type of the activity goal.
- **Possible values**:

  - `EventManagementLimit`—Event Management Limit
  - `Goal`
  - `WeightedGoal`—Weighted Goal

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderActivityGoalMeasureFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProviderActivityGoalMeasureHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
