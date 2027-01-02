---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3e77f9d3c256ddcb7e9fd811cfc1a336764470596ff1b6ed8e4d6bd80787613
title: EnablementCompetencyEval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-enablementcompetencyeval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementcompetencyeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21ce69fdf3abe51cacb688bc02a92f2819d2afe1b5c119ae7206280c45345142
products:
  - Salesforce Platform
---
# EnablementCompetencyEval

Represents a per-call, per-competency evaluation. It is created manually by a manager or by the AI scoring pipeline.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Provisional Conversation Insights Perm, Conversation Insights Pref, and Conversation Insights is ready are enabled for the org.
- Momentum is enabled for the org.

## Fields

### ApprovedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The manager who approved or rejected the evaluation.
- **Relationship name:** ApprovedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ApprovedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The timestamp when the evaluation was approved.

### CallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the parent Call.
- **Relationship name:** Call
- **Relationship type:** polymorphic
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [VideoCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videocall.html)

### EnablementCompetencyDefId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The parent competency definition being evaluated.
- **Relationship name:** EnablementCompetencyDef
- **Relationship type:** relationship
- **Refers to:** EnablementCompetencyDef

### EnablementProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the EnablementProgram record.
- **Relationship name:** EnablementProgram
- **Relationship type:** relationship
- **Refers to:** [EnablementProgram](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enablementprogram.html)

### EvaluatedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user responsible for the score.
- **Relationship name:** EvaluatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### EvaluatedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The timestamp when the evaluation was completed.

### EvaluationSource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The origin of the score. Possible values are:
- MANUAL
- AI

### IsApplicable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates whether this competency applied to the call. False indicates the AI or evaluator determined the competency was not relevant for this call.
- **Default value:** false

### Justification

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** AI or manual reasoning for the score.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Required. The name of the Enablement Competency Evaluation.

### Score

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The competency evaluation score, stored as integer in 0-4 range (5 levels).

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The approval workflow state.

