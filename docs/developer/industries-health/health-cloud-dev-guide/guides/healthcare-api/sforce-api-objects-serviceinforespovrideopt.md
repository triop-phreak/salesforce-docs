---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ebd532fe48a0941400bb246d7c26b378bf20d39c1efef6c787fca5d24034c1a
title: ServiceInfoRespOvrideOpt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-serviceinforespovrideopt.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforespovrideopt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 906529aab6ae0f9baaa8cb2e2c545a9ee2dbce7b6498a84d8019a5c605f0b7f4
products:
  - Health
---

# ServiceInfoRespOvrideOpt

Represents the possible reasons for overriding a service information response. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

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

### OverrideReasonCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The code representing a possible reason for overriding the service information response.

    This field is a polymorphic relationship field.

-   **Relationship Name**: OverrideReasonCode
-   **Refers To**: CodeSet

### ServiceInformationResponseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The asscoiated service information response.

    This field is a relationship field.

-   **Relationship Name**: ServiceInformationResponse
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceInformationResponse (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ServiceInfoRespOvrideOptChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ServiceInfoRespOvrideOptFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ServiceInfoRespOvrideOptHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

