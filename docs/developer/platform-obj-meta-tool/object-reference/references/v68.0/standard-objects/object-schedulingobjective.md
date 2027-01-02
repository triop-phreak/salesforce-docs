---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5867ad2bbc2fbec7b917cf80578db3f5ccd3f38c85c1ca230ec4ff2a2efe41bb
title: SchedulingObjective
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-schedulingobjective.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-schedulingobjective.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 059efe7e1e93ea5b69f5c3278f22f8503c0846761686444457f140477dfe15aa
products:
  - Salesforce Platform
---
# SchedulingObjective

Represents business goals that the scheduling tools consider.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, and delete records, the user needs to have the Workforce Engagement Planner permission set.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The scheduling objective description.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The developer name of the record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Possible values are the supported languages for Workforce Engagement.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The scheduling objective name.

### SchedulingCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The record that the scheduling objective applies to.
- **Possible values:**
  - **A** — A — Appointment
  - **B** — B — Shift

### SchedulingObjectiveType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of scheduling objective.
- **Possible values:**
  - **AgentPreference** — AgentPreference — Scheduling tools consider agents’ service resource preferences. In the UI, this value appears as Maximized Preferences.
  - **BalanceNonStandardShifts** — BalanceNonStandardShifts — Scheduling tools balance the number of shifts across available agents within a time period.
  - **BalanceShifts** — BalanceShifts — Scheduling tools balance the number of non-standard shifts across available agents within a time period.

