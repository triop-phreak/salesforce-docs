---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f487a02b98d2dfebc4df53f7d4fd373836cfd57e0bfa45dbda1713cf687e810a
title: AssessmentEnvelopeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-assessmentenvelopeitem.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-assessmentenvelopeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 902263d5040a5f201e859d23c8c4f8ad10e4cd104db04394b83a2fb77e66c693
products:
  - Life Sciences
---

# AssessmentEnvelopeItem

Represents information about an item in an envelope that contains the assessments related to a user. For example, you can create an item that contains an assessment for depression or anxiety. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssessmentEnvelopeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment envelope that is associated with the item.

    This field is a relationship field.

-   **Relationship Name**: AssessmentEnvelope
-   **Relationship Type**: Lookup
-   **Refers To**: AssessmentEnvelope

### AssessmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier for the assessment envelope item.

    This field is a relationship field.

-   **Relationship Name**: Assessment
-   **Relationship Type**: Lookup
-   **Refers To**: Assessment

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Tne name of the assessment envelope item.

### OmniProcessId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represent the related OmniProcess.

    This field is a relationship field.

-   **Relationship Name**: OmniProcess
-   **Relationship Type**: Lookup
-   **Refers To**: OmniProcess

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates the status of the assessment envelope item.
-   **Possible values**:

    -   `Completed`
    -   `InProgress`
    -   `NotStarted`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AssessmentEnvelopeItemChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [AssessmentEnvelopeItemFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [AssessmentEnvelopeItemHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

