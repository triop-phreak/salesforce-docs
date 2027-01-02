---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc1c5c611d00f08fd7f267f70ea65754de20c547d6a2283dc97965deb1cee929
title: RepossessionItemVendor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-repossessionitemvendor.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemvendor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 281f80e8697447a9bf937faccf0425c8bd7ee430b2d6f7453e2c9f298c2de0d4
products:
  - Automotive
---

# RepossessionItemVendor

Represents the assignment of a partner account to a repossession item for recovery work such as towing, storage, or transport. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account record associated with the assignee. This field is a relationship field.
-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### `AssignmentPurpose`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The purpose defining why an account or a user was assigned to the repossession item. Possible values are: `Towing`, `Long-term Storage`, or `Auction Transport`.

### `AssignmentStatus`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The current status of the assignee's work on the repossession. Possible values are: `Proposed`, `Accepted`, or `Declined`.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated unique identifier for the repossession item assignment record.

### `RepossessionItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The repossession item associated with the repossession item assignment record. This field is a relationship field.
-   **Relationship Name**: RepossessionItem
-   **Relationship Type**: Lookup
-   **Refers To**: RepossessionItem

