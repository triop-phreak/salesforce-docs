---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b12dc0a31c5e3e2282d40d3705822a43267b0bcda8a762e9ead977fdf01d506a
title: ActionCadenceRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-actioncadencerule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencerule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c9cbbc5b9c6f690862c79ad67e30f93538bee9dc63ecfce814d3033f949fac9
products:
  - Salesforce Platform
---
# ActionCadenceRule

Represents the logic that a branch step uses to determine which branch an action cadence tracker follows in an action cadence. Use ActionCadenceRule to learn about a branch step, including its logic and what the next step is.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ActionCadenceStepId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ActionCadenceStep that this rule is associated with.

This field is a relationship field.
- **Relationship name:** ActionCadenceStep
- **Relationship type:** masterdetail
- **Refers to:** [ActionCadenceStep](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencestep.html)

### ConditionLogic

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The logical operator used to evaluate the rule conditions. Possible values are:

- `AND`
 If this rule has several conditions, all of them must be `true` for this step to be `true`.

### GlobalEventType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** If the action cadence rule contains a global exit condition, this field contains the type of event that the rule represents.

Possible values are:

- `EmailReply`
- `EmailHardBounce`
- `EmailSoftBounce`
- `CallMeaningfulConnect`
- `CallNotInterested`
- `CallUnqualified`
- `CallLeftVoicemail`
- `CallCallBackLater`

This field is available in API version 49.0 and later.

### GraphState

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Represents the state of the `ActionCadenceRule` within the step graph, or sequence, of the related action cadence.
- **Possible values:**
  - **Included** — Included — This step rule is part of the step graph.
  - **Orphaned** — Orphaned — This step rule was removed from the step graph before the action cadence was activated. Orphaned step rules are deleted upon activation.
  - **Pending** — Pending — This step rule has been created but hasn’t been added to the step graph. Pending step rules can be added to the step graph in the future.
  - **Retired** — Retired — This step rule was previously part of an active action cadence step graph and was removed during an edit after activation. Retired step rules can have associated step trackers.

### OutcomeNextStepName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The next step in the action cadence if this rule evaluates as `true`. If this rule evaluates as `false`, the next step is `ActionCadenceStep.BranchDefaultStepName`.

### ParentRuleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The value of the `RuleName` field of the previous rule in the action cadence. Must contain a valid rule name value unless this rule is the root rule. `null` if this rule is a root rule.

### RuleName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name given to the rule. Every rule in an action cadence must have a unique name.

### RuleType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The type of step that this rule applies to.
- **Possible values:**
  - **BranchStep** — BranchStep — The rule evaluates the condition of a branch step. A branch step is an ActionCadenceStep record with the field `type` equal to `Branch`.
  - **RepeatedStep** — RepeatedStep — The rule evaluates the repeat steps for quick cadence. Available in API version 58.0 and later.
  - **RootStep** — RootStep — The rule evaluates a global exit condition.
  - **SubRootStep** — SubRootStep — Available in API version 58.0 and later.

## Usage

Use ActionCadenceRule to see all the rules associated with a branch step:

```
select RuleName from ActionCadenceRule  where ActionCadenceStep.ActionCadence.Name = "High Priority CFO"
```

