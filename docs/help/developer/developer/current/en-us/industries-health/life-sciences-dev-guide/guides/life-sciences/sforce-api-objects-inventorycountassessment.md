---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2ff7bc1bde69a300fbf34f5254125c0caf71879b1c965bb36e1f59d360024c8
title: InventoryCountAssessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-inventorycountassessment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-inventorycountassessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 677ff7f5e1cfe365bb25e5d22dd659b93902ff7813dd03291bae1b28442cbf2a
products:
  - Life Sciences
---

# InventoryCountAssessment

Represents an inventory count performed at a location. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual end date and time for the inventory count.

### ActualStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual start date and time for the inventory count.

### AssigneeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person who counts the inventory.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Assignee
-   **Refers To**: Contact, User

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The comment, note, or instruction that gives additional context for the inventory count.

### InventoryCountPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The inventory count plan associated with the inventory count.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountPlan
-   **Refers To**: InventoryCountPlan

### IsBlindCount

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the expected inventory quantity is visible to the assignee when they count the inventory (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The location associated with the inventory count.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Refers To**: Location

### LocationPrimaryUserId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The primary user of the location associated with the inventory count.

    This field is a relationship field.

-   **Relationship Name**: LocationPrimaryUser
-   **Refers To**: User

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the inventory count assessment record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the inventory count assessment record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PlannedEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The planned end date and time for the inventory count.

### PlannedStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The planned start date and time for the inventory count.

### Purpose

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the purpose of the inventory count.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the inventory count.
-   **Possible values**:

    -   `Assigned`
    -   `AuditorApproved`—Auditor Approved
    -   `Complete`—Completed
    -   `InProgress`—In Progress

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the inventory count.
-   **Possible values**:

    -   `Adhoc`
    -   `Audited`
    -   `Initial`
    -   `Periodic`

### VerificationSubmittedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the inventory count is submitted for verification.

### VerifierComment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The comment, note, or instruction for the verification of inventory count.

### VerifierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person who verifies the inventory count.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Verifier
-   **Refers To**: Contact, User

