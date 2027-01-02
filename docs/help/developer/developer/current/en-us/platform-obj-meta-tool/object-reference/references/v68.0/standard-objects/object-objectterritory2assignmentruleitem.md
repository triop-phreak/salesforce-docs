---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74629e8580d90feb7d6fb30683681159b9b7803dac018ae0b62ac3174a744b40
title: ObjectTerritory2AssignmentRuleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectterritory2assignmentruleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectterritory2assignmentruleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a731d92b795f3d4311cf54f464557d5b30a4b57fe503d28b3c1103b6150e0ce
products:
  - Salesforce Platform
---
# ObjectTerritory2AssignmentRuleItem

A single row of selection criteria for an ObjectTerritory2AssignmentRule object. ObjectTerritory2AssignmentRuleItem can only be created or deleted if the `BooleanFilter` field on its corresponding ObjectTerritory2AssignmentRule object is a `null` value. Available if Sales Territories has been enabled.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Standard users can access this object. If a territory model is in `Active` state, any standard user can view that model, including its territories and assignment rules. For territories in an active model, any standard user can view assigned records and assigned users subject to your Salesforce sharing settings. Users cannot view territory models in other states (such as `Planning` or `Archived`).

## Fields

### Field

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The standard or custom object field that the rule item will operate on.

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The criterion to apply for the rule item. For example: `equals`, `notContain`, or `startsWith`.

### RuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated ObjectTerritory2AssignmentRule.
- **Relationship name:** Rule
- **Relationship type:** masterdetail
- **Refers to:** [ObjectTerritory2AssignmentRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectterritory2assignmentrule.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The order in which this row is evaluated in relation to other ObjectTerritoryAssignmentRuleItem objects for the given ObjectTerritoryAssignmentRule. This field is required for assignment rule items, which are used in the Boolean conditions in assignment rule formulas.

### Value

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The field value or values to evaluate. For example: if the field is `Billing ZIP/Postal Code`, a value might be `94105`.

