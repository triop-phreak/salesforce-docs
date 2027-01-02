---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77d55c684a3f106b320b50240167ce4b6ae9a87776fa53b12d5cf285566334ac
title: PrstCntntDefAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prstcntntdefassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prstcntntdefassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a10952241034dd43cc8de7a483a459c03216af9a6eaa8704cfaa5b673db20b
products:
  - Life Sciences
---

# PrstCntntDefAssignment

Represents assignment of presentation content definition, such as a Podcast or Text Summary to the users, profiles, or groups authorized to access or view, enforcing content visibility and entitlement rules. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AssignedToId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents the profile the content definition is assigned to.

    This field is a relationship field.

-   **Relationship Name**: AssignedTo
-   **Refers To**: Profile

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Represents whether the assignment is active or not.
-   **Default value**: `false`

### PrstContentDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the parent definition record for the presentation content.

    This field is a relationship field.

-   **Relationship Name**: PrstContentDefinition
-   **Relationship Type**: Master-detail
-   **Refers To**: PrstContentDefinition (the master object)

