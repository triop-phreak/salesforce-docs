---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83d3b6ff2d7cc09e61d56f88aa0ef789cc373e8750079401bdcc081ce31f9786
title: MarketingGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-marketinggoal.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketinggoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65bcdfc7a5142a82c9c19baf8ddf669b4821061fb0057ccc50cc05b086b66840
products:
  - Salesforce Platform
---
# MarketingGoal

Represents a measurable target for a marketing program or a campaign, tracking target values, actual results, and assignments across different levels of the marketing hierarchy.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### ActualAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The actual monetary amount achieved till current date.

### ActualSourceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the type of source that hosts the information about the actual value or the actual amount of the marketing goal.
- **Possible values:**
  - **MANUAL** — MANUAL
  - **SDM** — SDM — Semantic Model

### ActualValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The actual value achieved till current date.

### AttributionModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the attribution model associated with the marketing goal.

This field is a relationship field.
- **Relationship name:** AttributionModel
- **Relationship type:** relationship
- **Refers to:** [AttribModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-attribmodel.html)

### CampaignId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the campaign that the goal belongs to.

This field is a relationship field.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### DataSpaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The ID of the data space that contains the semantic model for this template.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the marketing goal.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The end date of the goal.

### EngagementSignalMetricId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the engagement signal metric associated with the marketing goal.

This field is a relationship field.
- **Relationship name:** EngagementSignalMetric
- **Relationship type:** relationship
- **Refers to:** [EngagementSignalMetric](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementsignalmetric.html)

### ExternalSystemIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique identifier of the marketing goal in an external system.

### GoalRuleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the logical rule used to evaluate actual performance against the target. This determines whether the goal is achieved by meeting a minimum threshold (At Least) or staying within a maximum limit (At Most).
- **Possible values:**
  - **AT_LEAST** — AT_LEAST — At Least
  - **AT_MOST** — AT_MOST — At Most

### IsFinancialGoal

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the goal is a financial target (true) or a non-financial metric (false).

The default value is `false`.
- **Default value:** false

### LastRefreshStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the status of the most recent refresh of the goal's actual value or actual amount. For a goal with child goals, the refresh adds up the actual values or amounts from the child goals. For a goal without child goals, the refresh gets the actual value or amount from the goal's source. Possible values are: Submitted, In Progress, Completed, and Failed.

### LastRollupRunDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the automated rollup job last ran, aggregating actual values or amounts from child goals into this goal. This timestamp also helps identify a rollup that's stuck in progress for more than 90–120 minutes, so it can be retriggered.

### MarketingGoalTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The ID of the marketing goal template. This field is a relationship field.
- **Relationship name:** MarketingGoalTemplate
- **Relationship type:** relationship
- **Refers to:** MarketingGoalTemplate

### MarketingProgramId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the marketing program that the goal belongs to.

This field is a relationship field.
- **Relationship name:** MarketingProgram
- **Relationship type:** relationship
- **Refers to:** [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### MeasureType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the type of measure used to identify the target and actual values of the marketing goal.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the marketing goal.

### Notes

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Additional information about the goal.

### ParentGoalId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the goal that the current goal rolls up to.

This field is a relationship field.
- **Relationship name:** ParentGoal
- **Relationship type:** relationship
- **Refers to:** [MarketingGoal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketinggoal.html)

### RootMarketingGoalId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the top-level marketing goal that the current goal rolls up to.

This field is a relationship field.
- **Relationship name:** RootMarketingGoal
- **Relationship type:** relationship
- **Refers to:** [MarketingGoal](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketinggoal.html)

### SemanticMetricDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the semantic metric definition that hosts the information about the actual value or the actual amount of the marketing goal.

This field is a relationship field.
- **Relationship name:** SemanticMetricDefinition
- **Relationship type:** relationship
- **Refers to:** SemanticMetricDefinition

### SemanticModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The ID of the semantic model that contains the semantic metric definition for this template.
- **Relationship name:** SemanticModel
- **Relationship type:** relationship
- **Refers to:** SemanticModel

### SourceReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the campaign or marketing program that the goal belongs to.

This field is a polymorphic relationship field.
- **Relationship name:** SourceReference
- **Relationship type:** polymorphic
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [MarketingProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-marketingprogram.html)

### Stage

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the stage of the marketing goal.

The default value is `NOT_STARTED`.
- **Possible values:**
  - **AT_RISK** — AT_RISK — At Risk
  - **CANCELLED** — CANCELLED
  - **COMPLETE** — COMPLETE
  - **NOT_STARTED** — NOT_STARTED (default) — Not Started
  - **ON_TRACK** — ON_TRACK — On Track
- **Default value:** NOT_STARTED

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date of the goal.

### SubType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the subtype of marketing goal.

### TargetAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The target monetary amount of the goal.

### TargetValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The target value of the goal.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the type of marketing goal.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MarketingGoalFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MarketingGoalHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MarketingGoalOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MarketingGoalShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

