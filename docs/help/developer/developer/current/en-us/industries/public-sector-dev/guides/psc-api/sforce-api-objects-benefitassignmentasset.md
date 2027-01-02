---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e8530fe2e74e094065686e089d6efb91ac60be094a79bd24e1b94e7b09dd5f9
title: BenefitAssignmentAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-benefitassignmentasset.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-benefitassignmentasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ec9f5e6149fe7c2e7cc025238956ed9ab5a21fe997f86c168a94f1216f61870
products:
  - Public Sector
---

# BenefitAssignmentAsset

Represents a junction between an asset and a benefit assignment. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The asset related to the benefit assignment asset.

    This field is a relationship field.

-   **Relationship Name**: Asset
-   **Refers To**: Asset

### BenefitAssignmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The benefit assignment related to the benefit assignment asset.

    This field is a relationship field.

-   **Relationship Name**: BenefitAssignment
-   **Relationship Type**: Master-detail
-   **Refers To**: BenefitAssignment (the master object)

### EffectiveEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until which the asset is assigned to the benefit.

### EffectiveStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which the asset is assigned to the benefit.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the benefit assignment asset.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BenefitAssignmentAssetChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.



- [BenefitAssignmentAssetHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





