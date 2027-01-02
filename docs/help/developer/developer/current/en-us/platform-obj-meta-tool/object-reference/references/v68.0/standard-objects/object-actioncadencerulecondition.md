---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e36ebaf6709919ea70fcbbff99048d6be0f6789445750c7d2b7059f8f3dd9a5
title: ActionCadenceRuleCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-actioncadencerulecondition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencerulecondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31d494c3ecc74f10c22f0e132f912470a9e18b8e9b6a4ef314897153fde73212
products:
  - Salesforce Platform
---
# ActionCadenceRuleCondition

Represents the logic for a branch step.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### ActionCadenceRuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the ActionCadenceRule that this condition is associated with.
- **Relationship name:** ActionCadenceRule
- **Relationship type:** masterdetail
- **Refers to:** [ActionCadenceRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actioncadencerule.html)

### Operator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The conditional operator for this rule.
- **Possible values:**
  - **Equal** — Equal

### Resource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The field to evaluate. Possible values are:

- `CallDispositionCategory`
 Use by branch steps.
- `EmailEngagement`
 Used by ListenerBranch steps.

### RuleConditionName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the rule condition. Every rule condition in a cadence must have a unique name.

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The event that your cadence rule condition listens for to decide when the event is complete.

Possible values for emails are:

- `EmailOpen`
- `EmailLinkClick`

Possible values for calls are:

- `CallMeaningfulConnect`
- `CallUnqualified`
- `CallLeftVoicemail`
- `CallNotInterested`
- `CallCallBackLater`

## Usage

Use ActionCadenceRuleContion to see all the rule conditions associated with a branch step:

```
select RuleConditionName from ActionCadenceRuleCondition where ActionCadenceStepId= <ID of a branch step> 
```

