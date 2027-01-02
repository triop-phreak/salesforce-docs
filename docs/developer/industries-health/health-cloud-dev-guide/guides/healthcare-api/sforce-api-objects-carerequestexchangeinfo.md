---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dcace0ed352a9b74efceb37eb7e22e4d9001c3992b9ac87527b3cbc3d0092a0
title: CareRequestExchangeInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-carerequestexchangeinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carerequestexchangeinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22ca809b3995667ef7783d24d73b92acd6fb1ce43f476bc59285c5f888bf0aab
products:
  - Health
---

# CareRequestExchangeInfo

Represents information about a care request exchange. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareRequestId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The care request that the exchange details are captured for.

    This field is a relationship field.

-   **Relationship Name**: CareRequest
-   **Relationship Type**: Master-detail
-   **Refers To**: CareRequest (the master object)

### ExchangeMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the mode of exchange. For example, X12 is the standard mode of exchange between an intermediary and a payer.
-   **Possible values**:

    -   `direct`—Direct
    -   `ihe`—IHE
    -   `other`—Other
    -   `restful`—RESTful
    -   `x12`—X12

### ExchangeTargetType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the target of the care request exchange.
-   **Possible values**:

    -   `Intermediary`
    -   `Payer`
    -   `Provider`

### ExchangeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of care request exchange.
-   **Possible values**:

    -   `cancel`—Cancel
    -   `initial`—Initial
    -   `initialDocToPayer`—Initial Doc To Payer
    -   `query`—Query
    -   `subsequent`—Subsequent
    -   `update`—Update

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

### RequestDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when the request was sent or received.

### ResponseDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the response to the request was sent or received.

### ResponseStatusCode

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status code of the response.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareRequestExchangeInfoChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [CareRequestExchangeInfoFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareRequestExchangeInfoHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

