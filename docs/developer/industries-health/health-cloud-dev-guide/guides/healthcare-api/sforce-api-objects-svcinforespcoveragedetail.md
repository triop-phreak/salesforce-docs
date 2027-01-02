---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff7487d844d70f2d792756cf8f4ee10cef6b29246093fc2409dd7750d70f9d5a
title: SvcInfoRespCoverageDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-svcinforespcoveragedetail.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-svcinforespcoveragedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd553a9423d91c3d0d7487239d61c9616264f9cef9077b0707e98e41b0ae444b
products:
  - Health
---

# SvcInfoRespCoverageDetail

Represents additional coverage details about a service information response.  This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The additional information for the detail added to the service information response coverage.

### DetailCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code representing the detail added to the service information response coverage.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailCode
-   **Refers To**: CodeSet, CodeSetBundle

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of detail added to the service information response coverage.
-   **Possible values**:

    -   `ASSERTION_DETAIL`—Assertion Detail
    -   `BILLING_CODE`—Billing Code

### DetailValue

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The value of the detail type when the detail type is Assertion Identifier.

### DetailValueDataType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The data type of the detail value.
-   **Possible values**:

    -   `DT_BOOLEAN`—Boolean
    -   `DT_DATE`—Date
    -   `DT_DOUBLE`—Double
    -   `DT_STRING`—String
    -   `DT_URL`—URL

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

### ServiceInfoResponseCoverageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The service information response coverage that the additional details are captured for.

    This field is a relationship field.

-   **Relationship Name**: ServiceInfoResponseCoverage
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceInfoResponseCoverage (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SvcInfoRespCoverageDetailChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [SvcInfoRespCoverageDetailFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [SvcInfoRespCoverageDetailHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

