---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d15fb7de409c8bf67e8f37153bb8af90002433ce2a1817646e06731a8301d84
title: ProgramInitiativeEnrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-programinitiativeenrl.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-programinitiativeenrl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd19f1eab834c3fa29ae8e0d28215db8c11fa7d42f9cc08f7e47aece238ba719
products:
  - Net Zero
---

# ProgramInitiativeEnrl

Represents the enrollment details of a sustainability initiative in a program. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account associated with an organization enrolled in the initiative. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the enrollment in the initiative.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the enrollment for the participant in the initiative is active (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the initiative enrollment record.

### ProgramInitiativeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program initiative that's associated with the enrollee. This field is a relationship field.
-   **Relationship Name**: ProgramInitiative
-   **Relationship Type**: Lookup
-   **Refers To**: ProgramInitiative

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 emissions source associated with the environment, social, and governance initiative. This field is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the enrollment in the initiative.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset associated with the environment, social, and governance initiative. This field is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier associated with the environment, social, and governance initiative. This field is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### VehicleAssetEmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The vehicle asset associated with the environment, social, and governance initiative. This field is a relationship field.
-   **Relationship Name**: VehicleAssetEmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: VehicleAssetEmssnSrc

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ProgramInitiativeEnrlFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ProgramInitiativeEnrlHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





