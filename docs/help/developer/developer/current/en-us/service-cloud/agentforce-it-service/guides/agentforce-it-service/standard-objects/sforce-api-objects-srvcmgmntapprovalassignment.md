---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5bfe6df1d4725ded314dd831d4b5e165a3684dcf190b857c6620ceae2a40681
title: SrvcMgmntApprovalAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-srvcmgmntapprovalassignment.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-srvcmgmntapprovalassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 098131c41f60917ee15b051d65984be95841eb3dcd55c64375fabb10a86d98f0
products:
  - Agentforce IT Service
---

# SrvcMgmntApprovalAssignment

Represents the relationship between a service operation and a group or user to which the operation is assigned by default for approval. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedToId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The group or user to which a specific service business operation is assigned. This field is a polymorphic relationship field.
-   **Relationship Name**: AssignedTo
-   **Refers To**: Group, User

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the category of service management operations based on which the group assignment is classified.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OperationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of service operation for which a group or user is assigned for primary responsibility.
-   **Possible values**:

    -   `Major Incident Approval`

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SubCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the subcategory of service management operations based on which the group assignment is classified.

