---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dc683b608eaa0e652d1a3fdc0873b09255e2648745abdd1528dae404b210a6d
title: CareProcessingError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careprocessingerror.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-careprocessingerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f500289379eb081056a3f78d7b8411067bcf2c7b6e47245b3d146a9d5c56b06
products:
  - Health
---

# CareProcessingError

Stores information on processing errors sent from payer to provider on a member’s authorization request. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code that's associated with the resolution of the error that occurred when processing an authorization request.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ActionCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The description of the error.

### ErrorCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The code that's associated with the error that occurred when processing an authorization request.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ErrorCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### LastModifiedById

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The ID of the user who last updated the record.

### LastModifiedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user updated the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the care processing error.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object that's associated with the error.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceObject
-   **Relationship Type**: Lookup
-   **Refers To**: CareDiagnosis, CareRequest, CareRequestDrug, CareRequestItem

## Usage

When payer receives an authorization request from the provider, they review and validate the request details. If an error occurs during the request processing, payer must create appropriate care processing error records with reference to the care request record. This error information is sent to the provider as part of the request response. Alternatively, payers can also automate the record creation by configuring a flow that’s triggered whenever an authorization request is received in the payer system. The flow validates the care request record, identifies any error, and creates appropriate care processing error records to be sent to the provider.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareProcessingErrorChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API Version 63.0)

    - : Change events are available for the object.

- [CareProcessingErrorFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareProcessingErrorHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareProcessingErrorShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

