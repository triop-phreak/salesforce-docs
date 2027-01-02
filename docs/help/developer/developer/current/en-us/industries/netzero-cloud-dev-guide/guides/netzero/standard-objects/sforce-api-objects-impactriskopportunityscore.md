---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e331ed99ed792fbd86bd8e72089663f6038971f06dcc983ed41ffc9e058cde15
title: ImpactRiskOpportunityScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-impactriskopportunityscore.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impactriskopportunityscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 112aafa2572b85a1cacb8ff27035b375b08fa65a302333f1a44ce2104275cf3e
products:
  - Net Zero
---

# ImpactRiskOpportunityScore

Represents the score of an impact, risk, or opportunity for an assessment. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ImpactIrremediability

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value from 1 through 5 that represents the irremediability of an impact, where 1 indicates the lowest and 5 indicates the highest.

### ImpactRiskOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The impact risk opportunity record associated with the impact risk opportunity score. This field is a relationship field.
-   **Relationship Name**: ImpactRiskOpportunity
-   **Relationship Type**: Master-detail
-   **Refers To**: ImpactRiskOpportunity (the master object)

### ImpactScale

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value from 1 through 5 that represents the scale of an impact occurring, where 1 indicates the smallest scale and 5 indicates the largest scale.

### ImpactScope

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value from 1 through 5 that represents the scope of an impact, where 1 indicates the smallest scope and 5 indicates the largest scope.

### ImpactSeverity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value from 1 through 5 that represents the severity of an impact, where 1 indicates the lowest severity and 5 indicates the highest severity.

### ImpcRiskOppAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The impact risk opportunity assessment record associated with the impact risk opportunity score. This field is a relationship field.
-   **Relationship Name**: ImpcRiskOppAssessment
-   **Refers To**: ImpcRiskOppAssessment

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Likelihood

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value from 1 through 5 that represents the likelihood of a impact, risk, or opportunity occurring, where 1 indicates the lowest probability and 5 indicates the highest probability.

### Magnitude

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A value from 1 through 5 that represents the magnitude of a risk, impact, or opportunity, where 1 indicates the smallest magnitude and 5 indicates the largest magnitude.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### Notes

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Relevant context for scoring values.

## Usage

Reserved for future usage information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ImpactRiskOpportunityScoreFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ImpactRiskOpportunityScoreHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





