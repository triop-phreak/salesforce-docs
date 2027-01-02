---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a22f57b953de241c2b308c7aca04fcbee508f1d805572c9e7a09533df87626ce
title: ProgramTermApplnTimeline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-programtermapplntimeline.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-programtermapplntimeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b288daa75e5cdce7ce570c49308302ea6ee03809726ad13bb76e30470afc5d1d
products:
  - Education
---

# ProgramTermApplnTimeline

Represents a junction between Academic Term, Application Timeline, and Learning Program objects. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTermId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated Academic Term for which the program is being offered.

    This field is a relationship field.

-   **Relationship Name**: AcademicTerm
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicTerm

### ActionPlanTemplateVersionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The action plan template version associated with the Program Term Application Timeline.
-   **Relationship Name**: ActionPlanTemplateVersion
-   **Relationship Type**: Lookup
-   **Refers To**: ActionPlanTemplateVersion

### ApplicationTimelineId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated Application Timeline that determines when admissions to the program for this term are open.

    This field is a relationship field.

-   **Relationship Name**: ApplicationTimeline
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationTimeline

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearningProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The associated Learning Program which is accepting students for admission.

    This field is a relationship field.

-   **Relationship Name**: LearningProgram
-   **Relationship Type**: Lookup
-   **Refers To**: LearningProgram

### LearningProgramPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning Program Plan associated with the timeline.

    This field is a relationship field.

-   **Relationship Name**: LearningProgramPlan
-   **Refers To**: LearningProgramPlan

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

