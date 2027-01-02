---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a7e88174e1dd6070536afbb0323fd8e504514a09da1953fefffc0594c42d675
title: ProviderSearchSyncLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-providersearchsynclog.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-providersearchsynclog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae5b15d1ba91a779ffd619380487dd1e1a1749797fd6ef83dfcf7282d0acada5
products:
  - Life Sciences
---

# ProviderSearchSyncLog

Represents a log with information about the provider search data sync status of a healthcare provider record. This object is available in API version 49.0 and later.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Fields

### FacilityId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The business account of the facility.

    This field is a relationship field.

-   **Relationship Name**: Facility
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastSync

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp of the most recent data sync.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Message

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The message returned if an error occurred during the data sync.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the provider search sync log.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProviderId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The ID of the healthcare organization or the practitioner.

    This field is a relationship field.

-   **Relationship Name**: Provider
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareProvider

### ProviderName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of the healthcare provider.

### SyncStatus

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Sort
-   **Description**: The status of the data sync.
-   **Default value**: `Success`
-   **Possible values**:

    -   `Failure`
    -   `Success`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderSearchSyncLogChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [ProviderSearchSyncLogFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ProviderSearchSyncLogHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ProviderSearchSyncLogOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ProviderSearchSyncLogShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

