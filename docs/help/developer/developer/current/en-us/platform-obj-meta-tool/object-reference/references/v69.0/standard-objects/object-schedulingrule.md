---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8dbb617053c7b2e87b6bb40cad0afbd2bb9e3fad6f1bdc40784027d76e89c4ef
title: SchedulingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-schedulingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0643da48e0c28431dd2715e361eac3ce50067102db3f393a518dc146982c58a
products:
  - Salesforce Platform
---
# SchedulingRule

Represents scheduling rules that are hard constraints in the scheduling logic engine.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, and delete records, the user needs to have the Workforce Engagement Planner permission set.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The scheduling rule description.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name value of the record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the scheduling rule.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The scheduling rule name.

### SchedulingCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Shifts.
- **Possible values:**
  - **A** — A — Appointment
  - **B** — B — Shift

### SchedulingRuleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The scheduling rule type.
- **Possible values:**
  - **A** — A — Active Resources
  - **B** — B — Match Skills
  - **C** — C — Availability
  - **LimitNonstandardShifts** — LimitNonstandardShifts — Specifies a rule type that limits how many non-standard shifts can be assigned to each agent. This type is available in API version 54.0 and later.
  - **M** — M — Match Territory
  - **Q** — Q — Match Queues
  - **RestTimeMinutes** — RestTimeMinutes — Specifies a rule type that requires the agent to have a minimum rest time between consecutive shifts. This type is available in API version 56.0 and later.
  - **W** — W — Work Limit

