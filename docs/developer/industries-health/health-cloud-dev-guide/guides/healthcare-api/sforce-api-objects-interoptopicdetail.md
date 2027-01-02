---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca2fd354bf8db50f4ac8d47836d750302c204b83124c8352023e7facf4a3fc1b
title: InteropTopicDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopicdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopicdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c97ff6eb74685c2bee02f29be6625dbbadb61978407d4c5632954256cb6709e
products:
  - Health
---

# InteropTopicDetail

Represents the details of an interoperability topic. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The detail record added to the interoperability topic.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailRecord
-   **Refers To**: CodeSet, CodeSetBundle, ContactPointEmail, ContactPointPhone, InteropTopic

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of detail added to the interoperability topic.
-   **Possible values**:

    -   `CONTACT`—Contact
    -   `DERIVED_FROM`—Derived From
    -   `JURISDICTION`—Jurisdiction

### InteropTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic for which the details are added.

    This field is a relationship field.

-   **Relationship Name**: InteropTopic
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopic (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic detail record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic detail record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic detail.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicDetailChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

