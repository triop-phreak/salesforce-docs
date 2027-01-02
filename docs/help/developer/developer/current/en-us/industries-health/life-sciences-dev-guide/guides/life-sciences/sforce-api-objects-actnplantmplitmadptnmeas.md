---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a950513c0b36f79f14df717abb985d5648f66685d4ed9c670401161ee1dc3ddc
title: ActnPlanTmplItmAdptnMeas
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-actnplantmplitmadptnmeas.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-actnplantmplitmadptnmeas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0c7622f49e89977e7633b6882ed75a7d535c711fad08434c4c98d6c1534bb47
products:
  - Life Sciences
---

# ActnPlanTmplItmAdptnMeas

Represents the status and count of action plan template items. The records help track the adoption and execution progress of individual steps or tasks within an action plan template, and provides insights into how effectively process components are applied and utilized across various workflows. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanTemplateItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the action plan template item related to the adoption measure.

  This field is a relationship field.

- **Relationship Name**: ActionPlanTemplateItem
- **Refers To**: ActionPlanTemplateItem

### AdoptionCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of records with this status that are related to the action plan template item adoption.

### AdoptionStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the record related to the action plan template item adoption.
- **Possible values**:

  - `Not Started`
  - `In Progress`
  - `Completed`

### ReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the reference record related to the action plan template item adoption.

  This field is a polymorphic relationship field.

- **Relationship Name**: ReferenceRecord
- **Refers To**: ActionPlanItem, ActionPlanTemplateItem
