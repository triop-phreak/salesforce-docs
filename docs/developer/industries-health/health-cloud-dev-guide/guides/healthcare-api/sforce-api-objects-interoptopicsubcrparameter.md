---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96ac479e01b8e06398105668d7f9fe3297695de9ae9e2611749c666d40a641f0
title: InteropTopicSubcrParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopicsubcrparameter.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopicsubcrparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d8cc2a2e1b567ae26bce41c7d7fa42a801ed141ff887881d2b136d9cb4dbbb1
products:
  - Health
---

# InteropTopicSubcrParameter

Represents the parameters added to an interoperability topic subscription. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InteropTopicSubscriptionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic subscription for which the parameters are added.

    This field is a relationship field.

-   **Relationship Name**: InteropTopicSubscription
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopicSubscription (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic subscription parameter record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic subscription parameter record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic subscription parameter record.

### ParameterName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the parameter added to the interoperability topic subscription.

### ParameterValue

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The value of the parameter added to the interoperability topic subscription.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicSubcrParameterChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicSubcrParameterFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicSubcrParameterHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

