---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 631c471f723b405c2fbe6d143d3780f68ee360e17c3eb051dfa214f49c5de314
title: WorkTypeCareSpecialty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-worktypecarespecialty.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-worktypecarespecialty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c7fb7081c3bfbac68a4b97e14c3315e61e9878d0bb4f6fbe6182179a771d12a
products:
  - Health
---

# WorkTypeCareSpecialty

Represents a relationship between a care specialty and a visit type (Work Type). This object is available in API version 52.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareSpecialtyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The care speciality associated with the work type.

  This is a relationship field.

- **Relationship Name**: CareSpecialty
- **Relationship Type**: Lookup
- **Refers To**: CareSpecialty

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time that the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time that the record was last viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the `WorkTypeCareSpecialty` record.

### WorkTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The work type that the specialty is associated with. This is the parent record of the work type care specialty.

  This is a relationship field.

- **Relationship Name**: WorkType
- **Relationship Type**: Master-Detail
- **Refers To**: WorkType

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [WorkTypeCareSpecialtyFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [WorkTypeCareSpecialtyHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
