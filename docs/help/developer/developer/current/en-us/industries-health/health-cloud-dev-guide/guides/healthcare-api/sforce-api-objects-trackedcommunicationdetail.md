---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7207501e44ce4da2f741dbb25ad71e811aac70b67fa6181db6f7629c5cc63858
title: TrackedCommunicationDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-trackedcommunicationdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-trackedcommunicationdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e64ad946e8b7a0cdbd4f7cdae9eefe1cd68fedf8b386e4f98a6b37c597b9d1
products:
  - Health
---

# TrackedCommunicationDetail

Stores additional information associated with TrackedCommunication records. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DetailCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code set or code set bundle that contains the information to be added to the tracked communication record. Select a detail code when the specified detail type is Category, Medium, Reason Code, or Payload.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### DetailRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record that contains the information to be added to the tracked communication record. Select the record based on the detail type you’ve specified.


    -   For the Replaced Item detail type, select a tracked communication record.
    -   For the About detail type, select either a case or a case request record.
    -   For the Recipient detail type, select either an account or a healthcare provider record.
    -   For the Note detail type, select an author note record.
    -   For the Payload detail type, select an author note record.
    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailRecord
-   **Relationship Type**: Lookup
-   **Refers To**: Account, AuthorNote, CareRequest, Case, HealthcareProvider, TrackedCommunication

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of information that you’re adding to the tracked communication record.
-   **Possible values**:

    -   `About`
    -   `Category`
    -   `Medium`
    -   `Note`
    -   `Payload`
    -   `Reason Code`
    -   `Recipient`
    -   `Replaced Item`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the tracked communication detail.

### TrackedCommunicationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent tracked communication record you're adding information to.

    This field is a relationship field.

-   **Relationship Name**: TrackedCommunication
-   **Relationship Type**: Master-Detail
-   **Refers To**: TrackedCommunication

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TrackedCommunicationDetailChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)(API Version 63.0)

    - : Change events are available for the object.

- [TrackedCommunicationDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [TrackedCommunicationDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

