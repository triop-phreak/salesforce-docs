---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38f44fcb172e117fc195527dfa711b66620f0202552433b1939ce7aefaeb5f90
title: CareRequestSupportingCntnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-carerequestsupportingcntnt.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carerequestsupportingcntnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b5a4474adb9139950072c3ccc7ae62f2ca9bf7d9d914169f9240476110f344
products:
  - Health
---

# CareRequestSupportingCntnt

Represents details about supporting content of a care request such as assessments or content documents. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The care request that the supporting content is captured for.

    This field is a relationship field.

-   **Relationship Name**: CareRequest
-   **Relationship Type**: Master-detail
-   **Refers To**: CareRequest (the master object)

### CategoryCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The code representing the category that the supporting content belongs to.

    This field is a relationship field.

-   **Relationship Name**: CategoryCode
-   **Refers To**: CodeSetBundle

### InformationTypeCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code respresenting the type of supporting content added to the care request.

    This field is a relationship field.

-   **Relationship Name**: InformationTypeCode
-   **Refers To**: CodeSetBundle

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### ReasonCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code representing the reason why the supporting content is required.

    This field is a relationship field.

-   **Relationship Name**: ReasonCode
-   **Refers To**: CodeSetBundle

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The assessment or content document used as the supporting content.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: Assessment, ContentDocument

### RequestedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the supporting content was requested.

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence number of the content when multiple contents are available.

### SubmissionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the channel that's used to submit the supporting content.
-   **Possible values**:

    -   `CDex`
    -   `Fax`
    -   `Other`
    -   `Portal`
    -   `X12`

### SubmittedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the supporting content was submitted.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareRequestSupportingCntntChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [CareRequestSupportingCntntFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareRequestSupportingCntntHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

