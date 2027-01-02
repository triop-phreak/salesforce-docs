---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb29f566d4ca70c2b8d09258af1af34ddd1abb2469e34cb299ada4b9164cb5db
title: MedicalInsightGoalDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-medicalinsightgoaldef.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-medicalinsightgoaldef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 204efb859772f6c031e0dd394549b63a75bc2c705837714b2d5e97ee3e54fdb9
products:
  - Life Sciences
---

# MedicalInsightGoalDef

Represents the goal needed to address the medical insight.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### GoalDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The goal linked to the medical insight. This field is a relationship field.
- **Relationship Name**: GoalDefinition
- **Refers To**: GoalDefinition

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### MedicalInsightId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The medical insight linked to the goal. This field is a relationship field.
- **Relationship Name**: MedicalInsight
- **Relationship Type**: Master-detail
- **Refers To**: MedicalInsight (the master object)

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the medical insight goal definition record.
