---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4860d6995d5f8875508d8ba2f3f549cb1b40b46b5297233518d33261965b5db
title: CertDisposalOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-certdisposalorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-certdisposalorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b7a218a5b8b24f19f3835f12f431d40d910ea0b25e478dd18ee9531ccfd5310
products:
  - Agentforce IT Service
---

# CertDisposalOrderLineItem

Links an individual asset to a certificate of disposal for audit traceability. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CertificateOfDisposalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The certificate of disposal associated with the disposal order line item. This field is a relationship field.
-   **Relationship Name**: CertificateOfDisposal
-   **Relationship Type**: Master-detail
-   **Refers To**: CertificateOfDisposal (the master object)

### DisposalOrderId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The unique identifier of the disposal order line item. This field is a relationship field.
-   **Relationship Name**: DisposalOrder
-   **Refers To**: DisposalOrder

### DisposalOrderLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identifier of the disposal order line item. This field is a relationship field.
-   **Relationship Name**: DisposalOrderLineItem
-   **Refers To**: DisposalOrderLineItem

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the disposal order line item was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date and time when the disposal order line item was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-assigned number that identifies the disposal order line item.

