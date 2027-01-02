---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abfc5980fb2c49ac1e7098c5be8dc89a90008300262deb5b2bf542553f88e068
title: CareBarrierType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/api/objects/sforce-api-objects-carebarriertype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-carebarriertype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d850bb6a9ef0a1930a1733ceea2b68a961428af5232b27b77d61c9d6380340d
products:
  - Life Sciences
---

# CareBarrierType

Represents the standard, defined list of barriers maintained by an organization. Available in API version 45.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Medical vocabulary code for the barrier.

### CodeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Medical vocabulary code type for the barrier.
-   **Possible values**:

    -   `ICD-10-CM`
    -   `SNOMED CT`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Description of the barrier.

### DiagnosisCodeSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Diagnosis code set associated with the care barrier type.

    This is a polymorphic relationship field.

-   **Relationship Name**: DiagnosisCodeSet
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### HealthCareDiagnosisId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Diagnosis code for the barrier. HealthCareDiagnosisId may be deprecated in a future release, so use DiagnosisCodeSetId instead.

    This is a relationship field.

-   **Relationship Name**: HealthCareDiagnosis
-   **Relationship Type**: Lookup
-   **Refers To**: HealthCareDiagnosis

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this care barrier type is active.
-   **Default value**: `false`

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
-   **Description**: Name of the care barrier type.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareBarrierTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 60.0)

    - : Change events are available for the object.

- [CareBarrierTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CareBarrierTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CareBarrierTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CareBarrierTypeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

