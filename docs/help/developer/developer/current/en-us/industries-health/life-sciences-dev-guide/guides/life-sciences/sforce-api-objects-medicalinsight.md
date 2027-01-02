---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad8879034444898bd49601df55bf0ad9105d0cad50c3f64e6663ac7a89f9dfa
title: MedicalInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-medicalinsight.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-medicalinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7862632be575be25dfc011d012b4d96265d3d840fee71fcac3f878a09b48a946
products:
  - Life Sciences
---

# MedicalInsight

Represents the important information observed or heard through various outlets like meetings, calls, or research, which is used to inform strategies for better patient care.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChildMedicalInsightCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of similar insights that are associated with the medical insight.

### Content

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The description of the medical insight.

### DefaultRank

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The default rank of the medical insight that's determined based on the total number of linked insights and their upvotes.

### GoalDefinitionCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of goals linked to the medical insight.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastUpvotedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when a user last upvoted the medical insight.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the medical insight record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ParentMedicalInsightId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent record associated with the medical insight. This field is a relationship field.
-   **Relationship Name**: ParentMedicalInsight
-   **Refers To**: MedicalInsight

### SourceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the source of the medical insight.
-   **Possible values**:

    -   `Account`
    -   `Home Page`
    -   `Medical Insights Tab`
    -   `Meeting`
    -   `Visit`

### TopicNames

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The names of the topics that are tagged to the medical insight.

### UpvoteCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of upvotes received for the medical insight.

### VisitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The provider visit associated with the medical insight. This field is a relationship field.
-   **Relationship Name**: ProviderVisit
-   **Refers To**: Visit

