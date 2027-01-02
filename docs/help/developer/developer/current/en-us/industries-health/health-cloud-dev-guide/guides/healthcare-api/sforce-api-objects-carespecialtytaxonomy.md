---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f8b6e42ebcb11e4c13757ea7e5c8282a02996d991f6d68061b0104a5a60458b
title: CareSpecialtyTaxonomy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-carespecialtytaxonomy.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carespecialtytaxonomy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7eac9d85c70d50e25a2bb5026ba5d2023a2ff9dd20d2a69f6eca71330282786
products:
  - Life Sciences
---

# CareSpecialtyTaxonomy

The junction object between CareSpecialty and CareTaxonomy.  This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareSpecialtyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care specialty associated with a care specialty taxonomy.

    This is a relationship field.

-   **Relationship Name**: CareSpecialty
-   **Relationship Type**: Lookup
-   **Refers To**: CareSpecialty

### CareTaxonomyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The care taxonomy associated with a care specialty taxonomy.

    This is a relationship field.

-   **Relationship Name**: CareTaxonomy
-   **Relationship Type**: Lookup
-   **Refers To**: CareTaxonomy

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The system-generated name of the record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareSpecialtyTaxonomyFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareSpecialtyTaxonomyHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareSpecialtyTaxonomyChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

