---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c1f2d65608e94c590a3cd14979f7cc72f7903fc95de99a0274d8e79c843d0ba
title: EnergyAttrCertPurchase
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-energyattrcertpurchase.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-energyattrcertpurchase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a01e373ea8b11884eb96811c15de58f05f68ca5e51b506707f2607121d02880
products:
  - Net Zero
---

# EnergyAttrCertPurchase

Represents information about the purchase of energy attribute certificates from the clean energy project supplier. The information includes terms of engagement and the delivery type of energy attribute certificate. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CertifiedBy

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the organization that certified the clean energy project at the time of purchase.

### CleanEnergyProjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The clean energy project associated with the energy attribute certificate purchase. This field is a relationship field.
-   **Relationship Name**: CleanEnergyProject
-   **Relationship Type**: Lookup
-   **Refers To**: CleanEnergyProject

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the energy attribute certificate purchase.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the engagement with the power supplier.

### ExpectedAnnualPowerGnrn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected annual power generation measured in megawatts (MW).

### InvoiceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The invoice number associated with the energy attribute certificate purchase.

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
-   **Description**: The name of the energy attribute certificate purchase record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PlannedAnnualPowerGnrn

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The planned annual power generation measured in megawatt hour (MWh).

### ProjRegistryIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique identifier that's assigned by the registry to the clean energy project.

### PurchaseOrderNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The purchase order number associated with the energy attribute certificate purchase.

### PurchaseType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of purchase or agreement with the supplier of energy attribute certificate credits.
-   **Possible values**:

    -   `Other`
    -   `Power Purchase Agreement`
    -   `Renewable Tariff`
    -   `Self Generation`
    -   `Unbundled`
    -   `Virtual Power Purchase Agreement`

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the engagement with the power supplier.

### TotEnrgyAttrCrAllocMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total energy attribute credits allocated for the energy attribute certificate purchase measured in megawatt hour (MWh).

### TotEnrgyAttrCrAvlMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total energy attribute credits available for the energy attribute certificate purchase measured in megawatt hour (MWh).

### TotEnrgyAttrCrPurchMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total energy attribute credits purchased for the energy attribute certificate purchase measured in megawatt hour (MWh).

### TotalSpend

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total spend for the energy attribute certificate purchase.

### TradeLocation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The hub and delivery location where the electricity products are traded.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EnergyAttrCertPurchaseChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [EnergyAttrCertPurchaseFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EnergyAttrCertPurchaseHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EnergyAttrCertPurchaseShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

