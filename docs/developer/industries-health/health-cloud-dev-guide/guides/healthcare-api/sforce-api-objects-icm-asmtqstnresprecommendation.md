---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c17b8ed378762dd13407960ff23252fdd1e14bb3d23789a473cc7ed34406f2d1
title: AsmtQstnRespRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-icm-asmtqstnresprecommendation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-icm-asmtqstnresprecommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5899d485c41ddb8b393d2f5099177cfbaf261b7f029fb428a6e9439538a3a99e
products:
  - Health
---

# AsmtQstnRespRecommendation

Maps an assessment question’s response to the recommendation it has to provide for a care plan. Recommendations can be problems, goals, interventions, or other assessments. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentQuestionVersionId

-   **Type**: Master-detail
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment question whose response is mapped to a recommendation.

    The combination of values selected in the `AssessmentQuestionVersionId` and `OmniProcessId` fields must have a matching combination in at least one `OmniProcessAsmtQuestionVer` record.

-   **Relationship Name**: AssessmentQuestionVersion
-   **Refers To**: AssessmentQuestionVersion

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record

### OmniProcessId

-   **Type**: Lookup
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The assessment that this question-response-recommendation mapping is valid for. If a response to a question is mapped to the same recommendation, regardless of what assessment it’s a part of, then leave this field blank.

    This field is a relationship field.

-   **Relationship Name**: OmniProcess
-   **Refers To**: OmniProcess

### RecommendationReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The problem, goal, interventions, or assessment that a response to a question is mapped to.
-   **Relationship Name**: RecommendationReference
-   **Relationship Type**: Lookup
-   **Refers To**:

    -   ActionPlanTemplateVersion
    -   GoalDefinition
    -   OmniProcess
    -   ProblemDefinition

### TextResponse

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The response to a question that a recommendation is mapped to.

    This value must be under 255 characters.


## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AsmtQstnRespRecommendationFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AsmtQstnRespRecommendationHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

