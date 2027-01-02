---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c05b1010e4614a994fa05fc784f11d6a92eb10a44eecbd0620779142d5c5a2c
title: RsrchStdyRandomizationCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-rsrchstdyrandomizationcrit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-rsrchstdyrandomizationcrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d3be52ce4b0c4377e8db0ca178bb9f1bd16d0475dd65526bc8c2115c5f53c1b
products:
  - Life Sciences
---

# RsrchStdyRandomizationCrit

Represents the criteria definition for grouping the candidates participating in the research study. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramSiteId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care program site associated with the research study randomization criteria.

  This field is a relationship field.

- **Relationship Name**: CareProgramSite
- **Refers To**: CareProgramSite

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
- **Description**: The name of the research study randomization criteria.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the object assigned to the territory.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ResearchStdyRandomizationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study randomization associated with the research study randomization criteria.

  This field is a relationship field.

- **Relationship Name**: ResearchStdyRandomization
- **Refers To**: ResearchStdyRandomization

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RsrchStdyRandomizationCritChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [RsrchStdyRandomizationCritFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [RsrchStdyRandomizationCritHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [RsrchStdyRandomizationCritShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
