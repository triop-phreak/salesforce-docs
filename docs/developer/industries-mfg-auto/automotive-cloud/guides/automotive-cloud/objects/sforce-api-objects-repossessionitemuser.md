---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac5684c020d75781ce4dd3932113f6b7ae42da44a8bff3ed49a63833a5d66c47
title: RepossessionItemUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionitemuser.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f141b770e567d8a2aa7c5cefd98fc28bfbc30cc1b3dabb85252a1a583d78ec4
products:
  - Automotive
---

# RepossessionItemUser

Represents the assignment of a user to a repossession item for a vendor's recovery task. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AssignmentPurpose`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The functional role or task assigned to an individual vendor user for a repossession item including responsibilities, such as field investigation, legal serving, or physical transport, ensuring clear accountability. Possible values are: `Primary Recovery Agent`, `Spotter`, `Legal Process Server`, or `Transport Driver`.

### `AssignmentStatus`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The current work state or availability of the assigned user. Possible values are: `Active`, `Off-duty`, or `Completed`.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated unique identifier for the repossession item vendor user record.

### `RepossessionItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The repossession item associated with the repossession item user record. This field is a relationship field.
-   **Relationship Name**: RepossessionItem
-   **Relationship Type**: Lookup
-   **Refers To**: RepossessionItem

### `RepossessionItemVendorId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The repossession item vendor record associated with the repossession item user record. This field is a relationship field.
-   **Relationship Name**: RepossessionItemVendor
-   **Relationship Type**: Lookup
-   **Refers To**: RepossessionItemVendor

### `UserId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user associated with the repossession item vendor user record, who is performing the field work or managing the task. This field is a relationship field.
-   **Relationship Name**: User
-   **Relationship Type**: Lookup
-   **Refers To**: User

