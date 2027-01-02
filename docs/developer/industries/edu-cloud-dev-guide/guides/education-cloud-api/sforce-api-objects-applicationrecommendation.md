---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ad4980e939dbfa6403b2a50c96a83c436c8b3a8b63ac350a2a4114112a2ac5f
title: ApplicationRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applicationrecommendation.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationrecommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38f28eed761d8ace49b064057fa80555357af3559d97b2d3d1f2c5aa654c5e8b
products:
  - Education
---

# ApplicationRecommendation

Represents information about the recommendation for an individual application. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationRecommenderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contact associated with the recommendation as the recommender.

    This field is a relationship field.

-   **Relationship Name**: ApplicationRecommender
-   **Relationship Type**: Lookup
-   **Refers To**: ApplicationRecommender

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, it’s possible the user accessed this record or list view (`LastReferencedDate`) but didn’t view it.

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Recommendation

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The content submitted as the recommendation.

### SurveyResponseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The survey response associated with the application recommendation.

    This field is a relationship field. It’s available in API version 62.0 and later.

-   **Relationship Name**: SurveyResponse
-   **Refers To**: SurveyResponse

