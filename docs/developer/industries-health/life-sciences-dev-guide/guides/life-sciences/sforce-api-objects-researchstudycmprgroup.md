---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fddf081f66f7de1b4d56bc6fd77015b07169ea686bbeecfee5d585503e6e3bb5
title: ResearchStudyCmprGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-researchstudycmprgroup.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-researchstudycmprgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8114736d785e6adb6cec659228fa48f50b7634268165bfce288d366cec47f63
products:
  - Life Sciences
---

# ResearchStudyCmprGroup

Represents the details of a research study comparison group. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocationRatioValue

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The comparison group's allocation ratio in the research study randomization.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the research study comparison group.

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
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the research study randomization comparison group.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the object assigned to the territory.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ResearchStudyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The research study associated with the research study comparison group.

  This field is a relationship field.

- **Relationship Name**: ResearchStudy
- **Refers To**: ResearchStudy

### TypeCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The code set associated with the research study comparison group.

  This field is a relationship field.

- **Relationship Name**: TypeCode
- **Refers To**: CodeSet

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ResearchStudyCmprGroupFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ResearchStudyCmprGroupHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ResearchStudyCmprGroupShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
