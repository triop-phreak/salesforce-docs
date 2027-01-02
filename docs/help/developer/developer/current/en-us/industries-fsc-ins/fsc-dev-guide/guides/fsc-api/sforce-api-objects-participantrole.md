---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da62a5ebc4fc77d415f58d32fb197e3f2c0ba0b622adaeb2d0027244663f2895
title: ParticipantRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-participantrole.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-participantrole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 741262932aa4f753ae56b40d82cbab1042beeaca107eb1f3435dbf5750ce9bf2
products:
  - Financial Services
---

# ParticipantRole

Represents details such as the name and associated default access level for a role that a participant can have in the context of a parent record. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DefaultAccessLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The default sharing access granted to the participant role.
-   **Possible values**:

    -   `Edit`—Read/Write
    -   `None`
    -   `Read`—Read Only

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the participant role is activated (`true`) or not (`false`).

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language of the participant role.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for the participant role.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace prefix associated with this object.

### ParentObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The parent object for the participant role.
-   **Possible values**:

    -   `Account`
    -   `InteractionSummary`—Available in API version 51.0 and later.

    -   `Opportunity`

