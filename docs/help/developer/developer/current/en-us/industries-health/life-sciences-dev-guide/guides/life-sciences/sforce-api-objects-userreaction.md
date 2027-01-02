---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 889e0d29cb6fe234fcabf43afb4690ffda3b24932cace87bf092867384e75bd8
title: UserReaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-userreaction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-userreaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c6842b9da2133dc44b3f8cae63c4cb5023a2a7267412e59c700168d3c5cdf4e
products:
  - Life Sciences
---

# UserReaction

Represents the reaction from users to the medical insight, like upvote and downvote, which is used to identify trending insights.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Comments related to the reaction that was provided.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

    If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.


### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the user reaction record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SourceReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The medical insight associated with the user reaction. This field is a polymorphic relationship field.
-   **Relationship Name**: SourceReferenceRecord
-   **Refers To**: MedicalInsight

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of reaction that was provided.
-   **Possible values**:

    -   `DownVote`
    -   `UpVote`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Differentiates Life Science usage from other uses.
-   **Possible values**:

    -   `LifeScience`

### UserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user who reacted to the medical insight. This field is a relationship field.
-   **Relationship Name**: User
-   **Refers To**: User

