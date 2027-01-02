---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c05de1c9dd1b66d9263d0240100ae3086da4554ba3036f8af4d40ebbcb837bd7
title: AdverseEventOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-adverseeventoutcome.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-adverseeventoutcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0914ac90a31ebed8a80b23fec3013c9c9b09b91cf719c058fd8bd71d397dc538
products:
  - Life Sciences
---

# AdverseEventOutcome

Type of outcome from the adverse event. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdverseEventEntryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The parent adverse incident associated with the outcome.

  This field is a relationship field.

- **Relationship Name**: AdverseEventEntry
- **Relationship Type**: Master-detail
- **Refers To**: AdverseEventEntry (the master object)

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
- **Description**: The name of the research study.

### OutcomeCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The code of the adverse event outcome.

  This field is a polymorphic relationship field.

- **Relationship Name**: OutcomeCode
- **Refers To**: CodeSet, CodeSetBundle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdverseEventOutcomeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AdverseEventOutcomeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AdverseEventOutcomeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
