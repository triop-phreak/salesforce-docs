---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a55a49d7e12c925958ef45aca344cb0f498226f1ae8871128c79bb4e19eb934b
title: ServiceInfoRqstOpOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-serviceinforqstopoutcome.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforqstopoutcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a91ed2c942d20d3f711b68751eef0ab5c73a8a65dc04f3239fde324e4dd6e35
products:
  - Health
---

# ServiceInfoRqstOpOutcome

Represents the outcome of a service information request operation. This object is available in API version 63.0 and later.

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

### OutcomeCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code of the service information request operation outcome.

    This field is a relationship field.

-   **Relationship Name**: OutcomeCode
-   **Refers To**: CodeSetBundle

### OutcomeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of service information request operation outcome.

### ServiceInfoRequestOperationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The service information request operation associated with the outcome.

    This field is a relationship field.

-   **Relationship Name**: ServiceInfoRequestOperation
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceInfoRequestOperation (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ServiceInfoRqstOpOutcomeChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ServiceInfoRqstOpOutcomeFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ServiceInfoRqstOpOutcomeHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

