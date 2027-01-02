---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d63e3c64fe0ec2ad9fb5bb7edbf38eb96c981791eff43d85dbff989085f5ef5c
title: WebCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/consumer-sales-objects/fields-on-standard-objects/sforce-api-objects-webcart.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-webcart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da0802b265c5b6c1739cc63b4b5fb360d0c7bc324fbe226ff2706d553acfdedb
products:
  - Industry Solutions
---

# WebCart

Each row represents an item of an online shopping cart for a store built with B2B Commerce or B2C Commerce with total amounts for products, shipping and handling, and taxes. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The WebCart object is available with CMERLMB2CAddOn license.

**See Also**  


-   [WebCart](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcart.htm)

## Fields

### CalculationStatus

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of web cart calculation status after running the Place Sales Transaction API.
-   **Default value**: `NotStarted`
-   **Possible values**:

    -   `CartRequestFailed`—Cart Request Failed
    -   `CartRequestPartiallySaved`—Cart Request Partially Saved
    -   `CompletedWithPricing`—Completed With Pricing
    -   `CompletedWithoutPricing`—Completed Without Pricing
    -   `ConfigurationFailed`—Configuration Failed
    -   `NotStarted`—None in Progress
    -   `PriceCalculationFailed`—Price Calculation Failed
    -   `PriceCalculationInProgress`—Price Calculation in Progress
    -   `PriceCalculationQueued`—Price Calculation Queued
    -   `ReconciliationFailed`—Some Records Weren’t Saved
    -   `SaveFailedOrIncomplete`—Some Records Weren’t Saved
    -   `Saving`—Saving...

### Pricebook2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the pricebook associated with the web cart. This field is a relationship field.
-   **Relationship Name**: Pricebook2
-   **Refers To**: Pricebook2

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of web cart.
-   **Possible values**:

    -   `Cart`
    -   `ConsumerSales`—Consumer Sales
    -   `PayNowReadOnly`—Pay Now Read Only
    -   `ReadOnly`—Read Only
    -   `Template`

### ValidationResult

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of web cart transaction staus.
-   **Possible values**:

    -   `MissingContributor`—Missing Contributor
    -   `TransactionIncomplete`—Transaction Incomplete

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [WebCartChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [WebCartFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [WebCartHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [WebCartOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [WebCartShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

