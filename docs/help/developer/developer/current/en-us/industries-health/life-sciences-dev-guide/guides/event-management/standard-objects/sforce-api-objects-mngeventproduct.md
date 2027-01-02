---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fafbd601a74e8cc1e9938f5986dd2125f171cf08374c0213be4b3630c9c9f3c2
title: MngEventProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-mngeventproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 481dd2d2acf3ac46f0ef7ef6bd4f0b8b99ba8425aa313f09473292bfaf5b6333
products:
  - Life Sciences
---

# MngEventProduct

Represents a junction between a managed event and the product that's a focus area of the managed event. This object is available in API version 67.0 and later.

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
- **Description**: The ID of the managed event associated with the managed event product.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Relationship Type**: Master-detail
- **Refers To**: MngEvent (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the managed event product.

### ProductReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The ID of the product or product category associated with the managed event product.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductReferenceRecord
- **Refers To**: LifeSciMarketableProduct, Product2, ProductCategory

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external system that generated the record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external system.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MngEventProductChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [MngEventProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [MngEventProductHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
