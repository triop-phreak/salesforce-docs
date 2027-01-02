---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c95f110725a41d05cf747c777d4f002fd70ceb10b5f4ba28ebc0f20e0c6f9608
title: DisposalOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-disposalorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-disposalorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1b4b71bdb724fa328438441677f7a689c18d53c2b092b645d2b11d905ce16c
products:
  - Agentforce IT Service
---

# DisposalOrderLineItem

Represents an individual asset linked to a disposal order. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The asset associated with the disposal line item. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Refers To**: Asset

### DisposalOrderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The disposal order associated with the line item. This field is a relationship field.
-   **Relationship Name**: DisposalOrder
-   **Relationship Type**: Master-detail
-   **Refers To**: DisposalOrder (the master object)

### DisposalOrderLineItemNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-assigned number that identifies the disposal order line item.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the disposal order line item was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the disposal order line item was last viewed.

### Reason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for disposing of the asset.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the disposal order line item.
-   **Possible values**:

    -   `Disposed`
    -   `PendingCertificateOfDisposal`
    -   `PendingDisposal`
    -   `Shipped`
    -   `Void`

