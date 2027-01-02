---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8021d0f6a70cc2b64f86ebcab1c420b2e13994b4777abebc7d3c526aecc2ab1
title: SerializedProductTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-serializedproducttransaction.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-serializedproducttransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd3a04ae44ce77a35b84e15e1447776806ea74da4902d71aacc0a023948e0f10
products:
  - Manufacturing
---

# SerializedProductTransaction

Represents a change in the state of a serialized product. This object is available in API version 60.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the serialized product transaction.

### RelatedRecordId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The product consumed or the product transfer record associated with the serialized product transaction.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RelatedRecord
-   **Relationship Type**: Lookup
-   **Refers To**: ProductConsumed, ProductTransfer

### SerializedProductId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The serialized product associated with the serialized product transaction.

    This field is a relationship field.

-   **Relationship Name**: SerializedProduct
-   **Relationship Type**: Lookup
-   **Refers To**: SerializedProduct

### TransactionType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The type of the transaction.
-   **Possible values**:

    -   `Adjusted`
    -   `Consumed`
    -   `Damaged`
    -   `Found`
    -   `Lost`
    -   `Received`
    -   `Repaired`
    -   `Replenished`
    -   `Sent`
    -   `Withdrawn`

