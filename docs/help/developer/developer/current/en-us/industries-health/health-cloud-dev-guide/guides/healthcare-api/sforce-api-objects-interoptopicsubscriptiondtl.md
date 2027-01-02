---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86ec7c1ba59ff819a5a994bdc0b56484c973b969c49c5115afd53030ad0f99e0
title: InteropTopicSubscriptionDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopicsubscriptiondtl.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopicsubscriptiondtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c06c9df6f061dae901f2fab96d59f63790992834ce9b69bbba83cae2d9b4a2d
products:
  - Health
---

# InteropTopicSubscriptionDtl

Represents the details of an interoperability topic subscription. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The detail record added to the interoperability topic subscription.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailRecord
-   **Refers To**: ContactPointEmail, ContactPointPhone

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of detail added to the interoperability topic subscription.
-   **Possible values**:

    -   `Contact`

### InteropTopicSubscriptionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic subscription for which the details are added.

    This field is a relationship field.

-   **Relationship Name**: InteropTopicSubscription
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopicSubscription (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic subscription detail record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic subscription detail record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic subscription detail.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicSubscriptionDtlChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicSubscriptionDtlFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicSubscriptionDtlHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

