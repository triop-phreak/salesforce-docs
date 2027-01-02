---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5543ebf6b5c17f7005f5c9be6be1bc55fea8d10ad152f136d7a52d4043f92df
title: SchedulingRuleParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-schedulingruleparameter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingruleparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 310824601ff8a565ca4fb650ec2b84286791ff9155b4c05e52992ace12f70ad6
products:
  - Salesforce Platform
---
# SchedulingRuleParameter

Represents scheduling rule parameters associated with a scheduling rule.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, or delete records, the user needs to have the Workforce Engagement Planner permission set.

## Fields

### SchedulingParameterKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The scheduling rule parameter name.
- **Possible values:**
  - **ConsiderAbsence** — ConsiderAbsence — Consider absences when determining a service resource’s availability. This type is available in API version 56.0 and later.
  - **ConsiderSTM** — ConsiderSTM — Consider service territory membership when determining a service resource’s availability. Service territory membership defines the resource’s working hours in a location. This type is available in API version 56.0 and later.
  - **C** — C — Constraint Field Name
  - **L** — L — Limit Type
  - **R** — R — Resolution
  - **T** — T — Time Resolution
  - **W** — W — Work Unit

### SchedulingRuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The scheduling rule ID.

This is a relationship field.
- **Relationship name:** SchedulingRule
- **Relationship type:** masterdetail
- **Refers to:** [SchedulingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingrule.html)

### Value

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The scheduling rule parameter value.

