---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e084f7cdb51d1120c8ef4e7cf604005a27e6b2cbf7821d7f96f5b5814bf425e9
title: ProductFulfillmentLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-hc-productfulfillmentlocation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-hc-productfulfillmentlocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9739ee245a7f50786f14c4c17117ad86f0ed90a709ffb7f37d61613983ebf07
products:
  - Life Sciences
---

# ProductFulfillmentLocation

Associates a business account and a product inventory with the responsible field rep. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business account a field rep is responsible for visiting.

### FulfillmentLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The inventory location from which an order will be fulfilled.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location of the account the field rep visits.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Product Fulfillment Location record.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the product the field rep fulfills at the account.

### UserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The field rep responsible for the account and inventory.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProductFulfillmentLocationHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md) (API version 63.0)

    - : History is available for tracked fields of the object.

- [ProductFulfillmentLocationOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md) (API version 63.0)

    - : Sharing rules are available for the object.

- [ProductFulfillmentLocationShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md) (API version 63.0)

    - : Sharing is available for the object.

