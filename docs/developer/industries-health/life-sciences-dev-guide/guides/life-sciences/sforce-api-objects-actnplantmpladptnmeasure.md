---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9f771af3ef064324979f40c35513fe44780802eec431ffb9edaba9ec3389e1c
title: ActnPlanTmplAdptnMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-actnplantmpladptnmeasure.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-actnplantmpladptnmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9df868dd56f03605a8ac88148249acd6cdc804ab946b3314abf97b697987ddf9
products:
  - Life Sciences
---

# ActnPlanTmplAdptnMeasure

Represents the status and count of action plans created from an action plan template. The records help assess the adoption metrics of a predefined workflow and evaluates the template's effectiveness and application across business processes. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the action plan template version related to the adoption measure.

  This field is a relationship field.

- **Relationship Name**: ActionPlanTemplateVersion
- **Refers To**: ActionPlanTemplateVersion

### AdoptionCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of records with this status that are related to the action plan template version adoption.

### AdoptionStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the record related to the action plan template adoption.
- **Possible values**:

  - `Not Started`
  - `In Progress`
  - `Completed`

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the reference record related to the action plan template adoption.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: ActionPlan, ActionPlanTemplateVersion
