---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab96d709160c5b32a3a48de01fbedf40ac9846e15c9ca1d5c77827c3d33c3773
title: MaterialityTopicQstn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-materialitytopicqstn.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-materialitytopicqstn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e81cbf47af88e6e2f57b6356555076ed204f003f30ba030beacc59650abf4028
products:
  - Net Zero
---

# MaterialityTopicQstn

Represents the mapping between the materiality assessment topics and the materiality assessment survey questions. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ImpactType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of impact associated with the survey question.
-   **Default value**: `Inward`
-   **Possible values**:

    -   `Inward`
    -   `Outward`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (`LastReferencedDate`) and not viewed.

### MaterialityAssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The materiality assessment associated with the question. This field is a relationship field.
-   **Relationship Name**: MaterialityAssessment
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityAssessment

### MaterialityTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The materiality assessment topic associated with the question. This field is a relationship field.
-   **Relationship Name**: MaterialityTopic
-   **Relationship Type**: Lookup
-   **Refers To**: MaterialityTopic

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of this materiality assessment topic question.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [MaterialityTopicQstnFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [MaterialityTopicQstnHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





