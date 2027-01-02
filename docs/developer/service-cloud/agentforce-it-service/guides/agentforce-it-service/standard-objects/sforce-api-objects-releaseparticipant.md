---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0404ec95ff47c7300000a90ea16aa859169b5c8fd271ba78e37c9e7e31e6a06b
title: ReleaseParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-releaseparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-releaseparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b132791543ff26e02fdc93e7a926ea200001a2c363711b330642d7bdfcc149bd
products:
  - Agentforce IT Service
---

# ReleaseParticipant

Represents the relationship between a release and a user or group who participates in a release, such as an owner or a manager. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedToId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The user or group assigned to participate in a release. This field is a polymorphic relationship field.
-   **Relationship Name**: AssignedTo
-   **Refers To**: Group, User

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who owns the record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReleaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The release to which the participant is associated. This field is a relationship field.
-   **Relationship Name**: Release
-   **Refers To**: Release

### Role

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the role of a user or a group in a release, such as an owner or a manager. Values are `Member` or `Owner`.

