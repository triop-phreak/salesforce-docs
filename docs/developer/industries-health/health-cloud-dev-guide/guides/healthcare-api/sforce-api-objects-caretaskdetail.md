---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2999290db02d1d772c39d7f4ba10527f6cb9a3781f41cfef770bd24c486d68f6
title: CareTaskDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-caretaskdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-caretaskdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad1a3e51f069dc0d5d1a47bc3d0b6c1b0569651ce5c60f0046a29f7912c6bcd3
products:
  - Health
---

# CareTaskDetail

Represents extra details about a healthcare-related task such as the detail type, detail record, detail code, and detail value. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareTaskId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The care task associated with the care task detail.

    This field is a relationship field.

-   **Relationship Name**: CareTask
-   **Relationship Type**: Master-detail
-   **Refers To**: CareTask (the master object)

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of information you're adding to the care task record.
-   **Default value**: `BasedOn`
-   **Possible values**:

    -   `ActualPerformer`—Actual Performer
    -   `BasedOn`—Based On
    -   `ExpectedPerformer`—Expected Performer
    -   `InputType`—Input Type
    -   `Insurance`
    -   `OutputType`—Output Type
    -   `Reason`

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
-   **Description**: The name of the care task detail record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareTaskDetailChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [CareTaskDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareTaskDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

