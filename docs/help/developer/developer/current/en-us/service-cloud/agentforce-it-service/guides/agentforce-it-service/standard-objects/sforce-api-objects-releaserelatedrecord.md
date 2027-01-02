---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0c999c469d85e8513dd570c700de5602ae407b4a402bb7711c9966b384f7a77
title: ReleaseRelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-releaserelatedrecord.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-releaserelatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c49765a845c578d7faf253f9d7496c9e841142208c1ba2a9d3e4786c481711d
products:
  - Agentforce IT Service
---

# ReleaseRelatedRecord

Represents the relationship between a release and a record, such as incident, problem, or change request. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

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

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The issue associated with a release, which can be an incident, problem, or change request. This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedRecord
-   **Refers To**: ChangeRequest, Incident, Problem, Release

### RelationshipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the Incident, Problem, or Change (IPC) is related to a release as a source or created after the release is created.
-   **Possible values**:

    -   `linked_to_release`—Linked to Release
    -   `source_of_release`—Source of Release

### ReleaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The parent release associated with the issue. This field is a relationship field.
-   **Relationship Name**: Release
-   **Refers To**: Release

