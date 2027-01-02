---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0602340012826556759fa8356528f8710e65825348fb1b542bd366f348ad418b
title: Fields on ProductTransfer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-product-transfer-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-product-transfer-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31ec594de2ed3d1ea40880db714a3adaa7203593f696e9e0821030292baf7a04
products:
  - Life Sciences
---

# Fields on ProductTransfer

Life Sciences Cloud fields extend the standard ProductTransfer object to capture specific inventory and batch information.

## Fields

### InventoryCountReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The inventory count record where the product transfer is recorded.

    This field is a relationship field.

-   **Relationship Name**: InventoryCountReference
-   **Refers To**: InventoryCntProdtBatchItem

### InventoryOperationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The inventory operation associated with the product transfer.

    This field is a relationship field.

-   **Relationship Name**: InventoryOperation
-   **Refers To**: InventoryOperation

### ProductionBatchId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The production batch associated with the transferred products.

    This field is a relationship field.

-   **Relationship Name**: ProductionBatch
-   **Refers To**: ProductionBatch

### ReceivedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the transferred product is received at the destination location.

### TransferCause

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the cause of the product transfer.

### WarningMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The warning message displayed to the end user during product transfer.

