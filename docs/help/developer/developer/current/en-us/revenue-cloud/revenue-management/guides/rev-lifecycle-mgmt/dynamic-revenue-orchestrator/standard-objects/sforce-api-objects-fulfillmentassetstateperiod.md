---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 533351ef4f5da3de50f84a8c9af65eb06b152be0e6717b3c6c1d340c851a37bc
title: FulfillmentAssetStatePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentassetstateperiod.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentassetstateperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c4974c7612bb2511aaad59637d6872a01351b534148b1887329b1bbea3f8008
products:
  - Revenue Cloud
---

# FulfillmentAssetStatePeriod

Represents the period during which the fulfillment asset configuration is applicable. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**:

Possible values are:

-   `EUR`—Euro
-   `INR`—Indian Rupee
-   `USD`—U.S. Dollar

The default value is `USD`.

### EndTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Represents the end time of the state period. If null, the configuration is effective from Start Time. If Start Time is also null, the configuration is effective at all times.

### FulfillmentAssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents the fulfillment asset to which this fulfillment asset state period applies.

This field is a relationship field.

-   **Relationship Name**: FulfillmentAsset
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentAsset (the master object)

### IsSuperseded

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the state period is superseded and the record is replaced by a newer version due to updates by the fulfillment process.

The default value is `false`.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the fulfillment asset state period.

### Quantity

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Represents the fulfillment product quantity applicable for the state period.

### StartTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Represents the start time of the state period. If null, the configuration is effective until End Time. If End Time is also null, the configuration is effective at all times.

