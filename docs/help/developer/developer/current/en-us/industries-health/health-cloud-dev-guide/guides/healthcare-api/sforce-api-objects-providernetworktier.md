---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0683e310d19f811e91d2b549543880b704dfb7a6b618f5edac5a0bdbedf3f2f
title: ProviderNetworkTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-providernetworktier.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-providernetworktier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c46a77a5e196409e2f6f3d628c87089baff3198f81f1ac74ea21b4b158e708cb
products:
  - Health
---

# ProviderNetworkTier

Represents unique tiers for each provider network. This object is available in API version 53.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the description of the provider network tier.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the provider network tier is active.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Represents the name of the provider network tier.

### ProviderNetworkId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the parent provider network whose tier is specified by the record.

    This is a relationship field.

-   **Relationship Type**: Lookup
-   **Refers To**: HealthcarePayerNetwork

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderNetworkTierFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ProviderNetworkTierHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ProviderNetworkTierChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

