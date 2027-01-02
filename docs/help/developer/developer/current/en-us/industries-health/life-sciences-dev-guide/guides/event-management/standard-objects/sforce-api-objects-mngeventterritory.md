---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd4701c420cb444785e3d95e1d6ce3160c5a0a4501a2ef49749a0450c45b54d4
title: MngEventTerritory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-mngeventterritory.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventterritory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39077f7677ab8b11bc562d25fc76f28a38e52554c6ec40023628e97edf5f1c74
products:
  - Life Sciences
---

# MngEventTerritory

Represents a junction between a managed event and the territory that the managed event belongs to. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### MngEventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the managed event associated with the managed event territory.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Relationship Type**: Master-detail
- **Refers To**: MngEvent (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the managed event territory.

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

### TerritoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the territory associated with the managed event territory.

  This field is a relationship field.

- **Relationship Name**: Territory
- **Refers To**: Territory2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MngEventTerritoryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [MngEventTerritoryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
