---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8273fde02036ee8b9c26b5f31f56588bbdafb940cc95d3bca86201a96905e107
title: InteropTopicSubcrFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopicsubcrfilter.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopicsubcrfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ead2626e511a050377892fa2ea7b5303dba3d4becced7a7fd6c776d0d0457875
products:
  - Health
---

# InteropTopicSubcrFilter

Represents the subscriber's criteria for filtering the interoperability topic subscription event. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InteropTopicFilterId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The associated interoperability topic filter.

    This field is a relationship field.

-   **Relationship Name**: InteropTopicFilter
-   **Refers To**: InteropTopicFilter

### InteropTopicSubscriptionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic subscription to which the filter is applied.

    This field is a relationship field.

-   **Relationship Name**: InteropTopicSubscription
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopicSubscription (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic subscription filter record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic subscription filter record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic subscription filter record.

### OperatorType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of operator that applies to the filter.
-   **Possible values**:

    -   `APPROXIMATELY`—Approximately
    -   `ENDS_BEFORE`—Ends Before
    -   `EQUALS`—Equals
    -   `GREATER_OR_EQUALS`—Greater or Equals
    -   `GREATER_THAN`—Greater Than
    -   `LESS_OR_EQUALS`—Less or Equals
    -   `LESS_THAN`—Less Than
    -   `NOT_EQUALS`—Not Equals
    -   `STARTS_AFTER`—Starts After

### QueryOperatorType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of query operator that applies to the filter.
-   **Possible values**:

    -   `ABOVE`—Above
    -   `BELOW`—Below
    -   `CODE_TEXT`—Code Text
    -   `CONTAINS`—Contains
    -   `EXACT`—Exact
    -   `IDENTIFIER`—Identifier
    -   `IN`—In
    -   `ITERATE`—Iterate
    -   `MISSING`—Missing
    -   `NOT`—Not
    -   `NOT_IN`—Not In
    -   `OF_TYPE`—Of Type
    -   `TEXT`—Text
    -   `TEXT_ADVANCED`—Text Advanced
    -   `TYPE`—Type

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The value of the filter.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicSubcrFilterChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicSubcrFilterFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicSubcrFilterHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

