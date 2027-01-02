---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ba062573fda398cc88bb301c56a2413fd7cb30bf42fbb5c36449be7ec9a7080
title: InteropTopicFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopicfilter.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopicfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6a0155c15f5cb2776f754b9edb3476d3d4a731903c6e856bdcaefd61fc55d70
products:
  - Health
---

# InteropTopicFilter

Represents the properties by which an interoperability topic's notification can be filtered. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the interoperability topic filter.

### InteropTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic for which the filters are defined.

    This field is a relationship field.

-   **Relationship Name**: InteropTopic
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopic (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic filter record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic filter record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic filter.

### OperatorType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the type of operator that applies to the filter.

### QueryOperatorType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the type of query operator that applies to the filter.

### Resource

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The resource for which the notification is sent.

### ResourceField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The resource field that's used as a paramater in the filter.

### ResourceFieldUrl

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The URL of the resource field that's used as a paramater in the filter.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicFilterChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicFilterFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicFilterHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

