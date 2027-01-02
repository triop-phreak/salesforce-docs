---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7a1ec5feac852d7af5afeea0bed2adcb12bf45ebdbd809747d58386dfa04f46
title: ImpactRiskOpportunityTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-impactriskopportunitytopic.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-impactriskopportunitytopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7508476b683f4fc2caefac3fcf4f0ee92686fc28437c977b6f995ad46c488a8
products:
  - Net Zero
---

# ImpactRiskOpportunityTopic

Represents a junction between an impact risk opportunity and a materiality topic. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ImpactRiskOpportunityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The impact risk opportunity assesssment associated with the record. This field is a relationship field.
-   **Relationship Name**: ImpactRiskOpportunity
-   **Relationship Type**: Master-detail
-   **Refers To**: ImpactRiskOpportunity (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MaterialityTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The materiality topic assesssment associated with the record. This field is a relationship field.
-   **Relationship Name**: MaterialityTopic
-   **Refers To**: MaterialityTopic

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

## Usage

Reserved for future usage information.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ImpactRiskOpportunityTopicFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ImpactRiskOpportunityTopicHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





