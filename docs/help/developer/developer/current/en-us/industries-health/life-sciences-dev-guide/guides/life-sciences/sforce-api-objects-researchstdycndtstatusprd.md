---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef18caad28efbe99dce54280be56bebd2351d9e895e2adb9ea71913b59bc8791
title: ResearchStdyCndtStatusPrd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-researchstdycndtstatusprd.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-researchstdycndtstatusprd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7e4f0962baabd10da157136f2324f36f2b0ffdae6434ad129168e5591e2ec9f
products:
  - Life Sciences
---

# ResearchStdyCndtStatusPrd

Represents the time duration during which a research study candidate is assigned a specific status. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveEndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The effective end date and time of the candidate status.

### EffectiveStartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The effective start date and time of the candidate status.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the research study candidate status period.

### ResearchStudyCandidateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The research study candidate associated with the research study candidate status period.

  This field is a relationship field.

- **Relationship Name**: ResearchStudyCandidate
- **Relationship Type**: Master-detail
- **Refers To**: ResearchStudyCandidate (the master object)

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the candidate.
- **Possible values**:

  - `Dropped`
  - `Eligible`
  - `Enrolled`
  - `Evaluation Completed`
  - `Evaluation In Progress`
  - `In Consideration`
  - `Ineligible`
  - `New`
  - `Pre-screening`
  - `Randomized`
  - `Rejected`
  - `Screening`

### StatusReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The reason why the candidate was assigned the status.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ResearchStdyCndtStatusPrdChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.



