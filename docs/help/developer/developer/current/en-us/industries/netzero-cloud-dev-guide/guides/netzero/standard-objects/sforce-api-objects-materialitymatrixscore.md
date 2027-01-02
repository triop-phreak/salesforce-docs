---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c18ee41197b0881211bc4167c2d4ae3af6bec88a083b2e4132204ceae090606
title: MaterialityMatrixScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-materialitymatrixscore.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitymatrixscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7435436de5db960a6337e7282cc6e0f233d8dc2eb277415bcc3bd0ca70e911b
products:
  - Net Zero
---

# MaterialityMatrixScore

Represents the materiality matrix score used to visualize all the data gathered through materiality assessment intake process. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalculatedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Time in which the record was last calculated, should be generally equal to Update Date.

### InwardImpactScore

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The topic impact score for the company that conducts the materiality assessment.

### IsTopicRelevant

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the topic is materially relevant for the company (`true`) or not (`false`).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (`LastReferencedDate`) and not viewed.

### MaterialityAsmtTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The materiality assessment topic associated with the matrix. This field is a relationship field.
-   **Relationship Name**: MaterialityAsmtTopic
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityTopic

### MaterialityAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The materiality assessment associated with the matrix. This field is a relationship field.
-   **Relationship Name**: MaterialityAssessment
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityAssessment

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the materiality matrix score.

### OutwardImpactScore

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The topic impact score for the stakeholder interested in the materiality assessment conducted by the company.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [MaterialityMatrixScoreFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MaterialityMatrixScoreHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





