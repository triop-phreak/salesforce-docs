---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf8d8d4e3fed3eb0fb8df39605072ee01031595153b698fc8c77bfb5825e7c18
title: AcademicCatalogAcademicLevel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-academiccatalogacademiclevel.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiccatalogacademiclevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a5ba4151d992c3e93772b4893bd9263c2f65c98fb6792c585efde8838fb59da
products:
  - Education
---

# AcademicCatalogAcademicLevel

Represents an academic level that an academic catalog applies to, such as undergraduate, and the period when the catalog applies to that level. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicCatalogId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic catalog that's associated with the academic catalog academic level.

  This field is a relationship field.

- **Relationship Name**: AcademicCatalog
- **Relationship Type**: Lookup
- **Refers To**: AcademicCatalog

### AcademicLevelId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The academic level that's associated with the academic catalog academic level.

  This field is a relationship field.

- **Relationship Name**: AcademicLevel
- **Relationship Type**: Lookup
- **Refers To**: AcademicLevel

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the association between the academic level and the academic catalog ends.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the academic catalog academic level.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the association between the academic level and the academic catalog starts.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the association between the academic level and the academic catalog.
- **Possible values**:

  - `Active`
  - `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [AcademicCatalogAcademicLevelFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [AcademicCatalogAcademicLevelHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [AcademicCatalogAcademicLevelShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
