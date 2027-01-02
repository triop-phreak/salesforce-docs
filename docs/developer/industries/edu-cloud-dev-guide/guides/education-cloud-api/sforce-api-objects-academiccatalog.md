---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9aeaf6657bc434d550b2854ce448eb2a39204d58a77bbfe2497b62f0dd68941
title: AcademicCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academiccatalog.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiccatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0f8ef225a1cdb7939376a173b4f1fc2048b9eed9c546db74c8e6b7c09693836
products:
  - Education
---

# AcademicCatalog

Represents a collection of learnings offered at any level of the academic hierarchy over a defined timeframe to fulfill learning program plans. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the academic catalog.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The last date on which the academic catalog is effective.

### LastReferencedDate

- **Type**: datetime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: datetime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the academic catalog.

### NextCatalogId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The academic catalog that follows this academic catalog in sequence.

  This field is a relationship field.

- **Relationship Name**: NextCatalog
- **Relationship Type**: Lookup
- **Refers To**: AcademicCatalog

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PriorCatalogId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The academic catalog that precedes this academic catalog in sequence.

  This field is a relationship field.

- **Relationship Name**: PriorCatalog
- **Relationship Type**: Lookup
- **Refers To**: AcademicCatalog

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The first date on which the academic catalog is effective.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the academic catalog.
- **Possible values**:

  - `Draft`
  - `Active`
  - `Archived`

### VersionCode

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The code that identifies the version of the academic catalog.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AcademicCatalogFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AcademicCatalogHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AcademicCatalogShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
