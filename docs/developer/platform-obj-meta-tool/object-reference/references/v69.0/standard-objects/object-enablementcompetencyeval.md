---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98591218bdc7e6d40d2e8630c07a2975e85fd9a2a19c043427e6efeea2224bb0
title: EnablementCompetencyEval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-enablementcompetencyeval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementcompetencyeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e84e18584f224428b8fa337ae65de66a179115ef654f68f6aae83af8d7db752b
products:
  - Salesforce Platform
---
# EnablementCompetencyEval

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ApprovedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ApprovedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### CallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Call
- **Relationship type:** polymorphic
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

### EnablementCompetencyDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** EnablementCompetencyDef
- **Relationship type:** relationship
- **Refers to:** EnablementCompetencyDef

### EnablementProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** EnablementProgram
- **Relationship type:** relationship
- **Refers to:** [EnablementProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementprogram.html)

### EvaluatedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** EvaluatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### EvaluatedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### EvaluationSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### IsApplicable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Justification

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Enablement Competency Evaluation.

### Score

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

