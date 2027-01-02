---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fac6370170aaacd8201c15a260ba1c905260575e9d3a3e3e50f30a2a0d44a19c
title: SustainabilityPurchase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustainabilitypurchase.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitypurchase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52c0423d73294540f615dd332eaa7439ccb8a759a759a2d5ef42ca464080466
products:
  - Net Zero
---

# SustainabilityPurchase

Represents information related to the sustainability credits purchases such as carbon credits. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BillingAddress

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The billing address associated with the sustainability purchase.

### BillingCity

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The billing city associated with the sustainability purchase.

### BillingCountry

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The billing country associated with the sustainability purchase.

### BillingGeocodeAccuracy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The accuracy level of the geocode for the billing address.
-   **Possible values**:

    -   `Address`
    -   `Block`
    -   `City`
    -   `County`
    -   `ExtendedZip`
    -   `NearAddress`
    -   `Neighborhood`
    -   `State`
    -   `Street`
    -   `Unknown`
    -   `Zip`

### BillingLatitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The billing address latitude associated with the sustainability purchase.

### BillingLongitude

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The billing address longitude associated with the sustainability purchase.

### BillingPostalCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The billing address postal code associated with the sustainability purchase.

### BillingState

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The billing state associated with the sustainability purchase.

### BillingStreet

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The billing street associated with the sustainability purchase.

### BrokerId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the organization responsible for facilitating the supply of carbon credits. This field is a relationship field.
-   **Relationship Name**: Broker
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the sustainability purchase.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier of the data that is imported for the carbon credit project.

### InvoiceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The invoice number associated with the sustainability purchase.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the sustainability purchase record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The primary user associated with the sustainability purchase. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PurchaseOrderNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The purchase order number associated with the sustainability purchase.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of the sustainability purchase.
-   **Possible values**:

    -   `CARBON_CREDITS`—Carbon Credits

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [SustainabilityPurchaseFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [SustainabilityPurchaseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [SustainabilityPurchaseShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

