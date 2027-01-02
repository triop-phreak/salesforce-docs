---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 296b7ea5915964bdfb35a46b1c5d264bfb0676a49ab623bfeb23e0a513a31275
title: ServiceInfoRespSuggestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-serviceinforespsuggestion.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforespsuggestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b471b9b525b685d8f27a55c3263da822f27431036630e37786125b243d62863
products:
  - Health
---

# ServiceInfoRespSuggestion

Represents suggestions in a service information response. For example, suggesting a change in medication dosage. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the service information response suggestion.

### ServiceInformationResponseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated service information response.

    This field is a relationship field.

-   **Relationship Name**: ServiceInformationResponse
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceInformationResponse (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ServiceInfoRespSuggestionChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ServiceInfoRespSuggestionFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ServiceInfoRespSuggestionHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

