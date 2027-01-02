---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59f90cc21a96e64aeaafbf4187844b93b718e848338b50129eeef54363ce976e
title: ProductSvcCmpnDefProdtBtch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-productsvccmpndefprodtbtch.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-productsvccmpndefprodtbtch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fdd10a80c9ee6dc84e0d777a75b9a32f9133a3fdc152cbe7cd0fdd3e733bef6
products:
  - Automotive
---

# ProductSvcCmpnDefProdtBtch

Represents the production batch details for a product campaign definition item. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product service campaign definition production batch.

### `ProductSvcCampaignDefId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign definition associated with the product service campaign definition production batch. This field is a relationship field.
-   **Relationship Name**: ProductSvcCampaignDef
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductSvcCampaignDef (the master object)

### `ProductionBatchId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The production batch associated with the product service campaign definition production batch. This field is a relationship field.
-   **Relationship Name**: ProductionBatch
-   **Refers To**: ProductionBatch

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [ProductSvcCmpnDefProdtBtchChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [ProductSvcCmpnDefProdtBtchHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

