---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c6de2777c900c19909a297715ba774d1e3fb0afce9f38d32f45319e5c163997
title: ResearchStdySearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-researchstdysearchablefield.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-researchstdysearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41ed250036c27cf16fd088af96fcb1604da0c4dfda194e8ba7aace05bf68bf41
products:
  - Life Sciences
---

# ResearchStdySearchableField

Represents a common dataset that includes multiple fields and values from multiple objects and serves as the basis for searches related to research studies. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrentEnrolleCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The current enrollment count of the research study.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the research study.

### DoesAcceptHealthyCandidates

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the research study accepts healthy candidates (true) or not (false).
- **Default value**: `false`

### EligibleGender

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The eligible gender for the research study.

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end date and time of the research study.

### Focus

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The focus of the research study.

### Intent

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The intent of the research study.

### Keywords

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The keywords that are used to search for the research study.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MaximumEligibleAge

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The maximum eligible age for the research study.

### MinimumEligibleAge

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The minimum eligible age for the research study.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the research study searchable field.

### OmniProcess

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the Omni Process associated with the research study.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the object assigned to the territory.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Phase

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The phase of the research study.

### PrimaryConditionArea

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The focus area of the research study.

### ResearchStudyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study associated with the research study searchable field.

  This field is a relationship field.

- **Relationship Name**: ResearchStudy
- **Refers To**: ResearchStudy

### ResearchStudyNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier number of the research study.

### ResearchStudyType

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of research study.

### SiteCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The count of sites where the research study is conducted.

### Sponsor

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The sponsor of the research study.

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start date and time of the research study.

### Status

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the research study.

### Summary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The summary of the research study.

### TargetEnrolleeCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The maximum enrollment count of the research study.

### Title

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The title of the research study.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ResearchStdySearchableFieldChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ResearchStdySearchableFieldFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ResearchStdySearchableFieldHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ResearchStdySearchableFieldShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
