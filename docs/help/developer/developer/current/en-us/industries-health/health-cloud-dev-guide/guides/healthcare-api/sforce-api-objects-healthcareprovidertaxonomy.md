---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddcabc687b7285399177de3cc7641f1325016f3d5e97a3846467893408c51cd0
title: HealthcareProviderTaxonomy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-healthcareprovidertaxonomy.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-healthcareprovidertaxonomy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25f1ee119e7c01c866c719be34a9232288c12e8b01fd7312392b85b986cecfec
products:
  - Life Sciences
---

# HealthcareProviderTaxonomy

Represents taxonomy or subspecialty codes for a practitioner or facility. A provider or facility can have multiple taxonomies. 

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business account associated with the provider taxonomy.

    This is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this taxonomy is effective.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this taxonomy is no longer effective.

### HealthcareProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The healthcare provider associated with the taxonomy. This field is available in API version 62.0 and later when Site Management (Pilot) is enabled.

    This field is a relationship field.

-   **Relationship Name**: HealthcareProvider
-   **Refers To**: HealthcareProvider

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is active.

### IsPrimaryTaxonomy

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the taxonomy is the provider's primary taxonomy.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Name of the provider taxonomy.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PractitionerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Contact record for the practitioner.

    This is a relationship field.

-   **Relationship Name**: Practitioner
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: System from which the record was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Record ID in source system of provider directory.

### TaxonomyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Care taxonomy record associated with the provider taxonomy.

    This is a relationship field.

-   **Relationship Name**: Taxonomy
-   **Relationship Type**: Lookup
-   **Refers To**: CareTaxonomy

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [HealthcareProviderTaxonomyChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [HealthcareProviderTaxonomyFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [HealthcareProviderTaxonomyHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [HealthcareProviderTaxonomyOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [HealthcareProviderTaxonomyShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

