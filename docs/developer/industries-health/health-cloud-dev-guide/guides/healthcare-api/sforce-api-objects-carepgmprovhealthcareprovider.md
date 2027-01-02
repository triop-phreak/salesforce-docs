---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24201806448e0200edfb8a0e653e1eefd96dd87599c0d0321e72c931443d885f
title: CarePgmProvHealthcareProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-carepgmprovhealthcareprovider.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carepgmprovhealthcareprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 091997dc40eb69867ee9adca0281347de44e34fdf5429755dad9011d485e3a5d
products:
  - Life Sciences
---

# CarePgmProvHealthcareProvider

Represents a junction object identifying the primary healthcare professional associated with a care program provider and to look up all healthcare professionals for care program providers.  This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareProgramProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the care program provider that is associated with the healthcare provider (healthcare professional).

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when this association record is effective.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when this association record is no longer effective.

### HealthcareProviderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the healthcare provider (healthcare professional) that is associated with the care program provider.

### IsPrimaryProvider

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the healthcare provider (healthcare professional) is the primary provider for the care program provider.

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
-   **Description**: The name for this association between a care program provider and a healthcare provider (healthcare professional).

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system from which the record was sourced.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the system from which the record was sourced.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [CarePgmProvHealthcareProviderChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0)

    - : Change events are available for the object.

- [CarePgmProvHealthcareProviderFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CarePgmProvHealthcareProviderHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

