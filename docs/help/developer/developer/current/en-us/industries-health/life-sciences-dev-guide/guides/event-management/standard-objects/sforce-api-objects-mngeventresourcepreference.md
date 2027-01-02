---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d38fb16fa5697d9ccc0deae7e5ee70520859e98f6a90a9c34dcfc42659b803
title: MngEventResourcePreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-mngeventresourcepreference.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventresourcepreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 350f44540620a4184051c5afa8550df2116bbe38f1dadc85d80a96e215c4b471
products:
  - Life Sciences
---

# MngEventResourcePreference

Represents the preference rank of a resource that's requested for a managed event. This object is available in API version 67.0 and later.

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

### MngEventResourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the managed event resource that's requested.

  This field is a relationship field.

- **Relationship Name**: MngEventResource
- **Relationship Type**: Master-detail
- **Refers To**: MngEventResource (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the managed event resource preference.

### Rank

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the rank of the preference when there are multiple preferences for a managed event resource.

### RequestedResourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the resource that's requested.

  This field is a polymorphic relationship field.

- **Relationship Name**: RequestedResource
- **Refers To**: Location, Product2

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MngEventResourcePreferenceFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [MngEventResourcePreferenceHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
