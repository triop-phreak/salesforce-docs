---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e66408d05f9380b3e7627c5cb255a86342b0019e2e9ade13ea5c8308de9a77e9
title: GoalDefAdoptionMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-goaldefadoptionmeasure.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-goaldefadoptionmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab49319aac14860f3afd663b5099382bd4b19eb3d95d7f1b0b73f4fd2d4d062a
products:
  - Life Sciences
---

# GoalDefAdoptionMeasure

Represents the status and count of account plan objectives linked to a goal definition. The records help track the usage and adoption of strategic goals, providing insight into which standardized goals are actively driving customer account strategies. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdoptionCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of account plan objectives currently in this status for the specified Goal Definition.

### AdoptionStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The objective status value to count. Valid values are Not Started, In Progress, and Completed.
- **Possible values**:

  - `Not Started`
  - `In Progress`
  - `Completed`

### GoalDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Goal Definition for which you track adoption status across account plans in the territory.

  This field is a relationship field.

- **Relationship Name**: GoalDefinition
- **Refers To**: GoalDefinition

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Territory Business Plan under which this adoption measure is aggregated.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: TerritoryBusinessPlan
