---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f452e34483c4c7aec912337208589a3dac6c1aede2fa563c51adbb64fe8042a
title: CareSpecialtyTaxonomy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-carespecialtytaxonomy.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-carespecialtytaxonomy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3973c8de9f24a38b780a9ea98d53c00c1c7c486c002fac4d780ca3b109a66837
products:
  - Public Sector
---

# CareSpecialtyTaxonomy

Represents a junction between a care specialty and a care taxonomy. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org. To access the object, you need the Provider Management Access permission set or the Provider Management permission set license. Partner users need the Provider Management for Partner permission set or permission set license.

## Fields

### CareSpecialtyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care specialty associated with the care specialty taxonomy.

    This field is a relationship field.

-   **Relationship Name**: CareSpecialty
-   **Relationship Type**: Master-detail
-   **Refers To**: CareSpecialty (the detail object)

### CareTaxonomyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care taxonomy associated with the care specialty taxonomy.

    This field is a relationship field.

-   **Relationship Name**: CareTaxonomy
-   **Relationship Type**: Master-detail
-   **Refers To**: CareTaxonomy (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the care specialty taxonomy.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareSpecialtyTaxonomyChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [CareSpecialtyTaxonomyFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CareSpecialtyTaxonomyHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





