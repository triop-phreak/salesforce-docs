---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f98a69994104a4f3b28e534f98018887c38c16b8cfbcb87eabaf4724b9a9f2a
title: ResearchStudyRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-researchstudyrelation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-researchstudyrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1963b112621b949a323576b7adaf12dddecac80fd946cbe1b5c60b3e2145def7
products:
  - Life Sciences
---

# ResearchStudyRelation

Represents different related research studies. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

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
- **Description**: The name of the research study relation.

### RelatedResearchStudyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The smaller research study that's a part of the larger study.

  This field is a relationship field.

- **Relationship Name**: RelatedResearchStudy
- **Refers To**: ResearchStudy

### ResearchStudyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The larger research study that the smaller study is a part of.

  This field is a relationship field.

- **Relationship Name**: ResearchStudy
- **Relationship Type**: Master-detail
- **Refers To**: ResearchStudy (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ResearchStudyRelationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ResearchStudyRelationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ResearchStudyRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
