---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9740f4d13d78b85fb5d89b8d92b296be995cd9993ba5754b7134a4df573791a
title: EnergyAttrCertCredit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-energyattrcertcredit.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-energyattrcertcredit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a089879035953b0fa176b4d6fdbcdc2bc274c6f95b11f914ade10a0a3f91b4f
products:
  - Net Zero
---

# EnergyAttrCertCredit

Represents information about the energy attribute certificate credits related to energy attribute certificate purchase. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CleanEnergyProjectId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The clean energy project related to the energy attribute certificate purchase that's associated with the purchase of energy attribute certificate credits. This field is a relationship field.
-   **Relationship Name**: CleanEnergyProject
-   **Relationship Type**: Lookup
-   **Refers To**: CleanEnergyProject

### CleanEnergyType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The clean energy type from clean energy project related to the energy attribute certificate purchase that's associated with the purchase of energy attribute certificate credits.
-   **Possible values**:

    -   `Biomass`
    -   `Geothermal`
    -   `Solar`
    -   `Wind`

### CostPerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cost of the credits for each unit of emissions.

### CreditsAllocatedInMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The credits that are allocated to the emissions inventory of the organization measured in megawatt hour (MWh).

### CreditsAvailableInMwh

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The credits that are available after allocation measured in megawatt hour (MWh).

### CreditsIssueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the credits were issued.

### CreditsPurchasedInMwh

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The credits that are purchased by the organization measured in megawatt hour (MWh).

### CreditsRetiredDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the credits are retired from the registry.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the energy attribute certificate credit record.

### EnergyAttrCertPurchaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The energy attribute certificate purchase record that's associated with the purchase of energy attribute certificate credits. This field is a relationship field.
-   **Relationship Name**: EnergyAttrCertPurchase
-   **Relationship Type**: Lookup
-   **Refers To**: EnergyAttrCertPurchase

### IsRetired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the energy attribute certificate credit is retired (`true`) or not (`false`) so it can be allocated to the stationary asset energy use records.
-   **Default value**: `false`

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the energy attribute certificate credit record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PurchaseDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the energy attribute certificate credits were purchased.

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the organization responsible for supplying the energy attribute certificate credits. This field is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### TotalCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount spent on the credits.

### VintagePeriod

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The period when the energy attribute certificate credits were issued.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [EnergyAttrCertCreditChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [EnergyAttrCertCreditFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EnergyAttrCertCreditHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EnergyAttrCertCreditShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

