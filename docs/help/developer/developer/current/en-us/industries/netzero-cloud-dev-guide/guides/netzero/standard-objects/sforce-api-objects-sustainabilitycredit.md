---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05aa0545fc9a658c11d2eb69686fd1fedd3b2a6ab75b181855feed1b3cd75fc8
title: SustainabilityCredit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustainabilitycredit.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitycredit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37c176abdf15bf25472cf5c1b64db54e6fb62861813b233ef089e0e088d8adc3
products:
  - Net Zero
---

# SustainabilityCredit

Represents information about the sustainability credits that are a part of a sustainability purchase. This object is available in API version 56.0 and later.



## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### CostPerUnit

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cost of the credits for each unit of emissions.

### CrbnCreditProjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The carbon credit project that's associated with sustainability credit. This field is a relationship field.
-   **Relationship Name**: CrbnCreditProject
-   **Relationship Type**: Lookup
-   **Refers To**: CrbnCreditProject

### CreditsAllocated

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The credits that are allocated to the emissions inventory of the organization.

### CreditsAvailable

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The credits that are available after allocation.

### CreditsIssueDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the credits were issued.

### CreditsPurchased

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The credits that are purchased by the organization.

### CreditsRetiredDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the credits are retired from the registry.

### CreditsUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for the credits.
-   **Default value**: `TCO2E`
-   **Possible values**:

    -   `TCO2E`—tCO2e

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the sustainability credit item.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier of the data that is imported for the carbon credit project.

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
-   **Description**: The name of the sustainability credit item.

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
-   **Description**: The date when the sustainability credits were purchased.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the sustainability credit.
-   **Possible values**:

    -   `HELD_WITH_REGISTRY`—Held with Registry
    -   `RETIRED`—Retired

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the organization responsible for supplying the sustainability credits. This field is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### SustainabilityPurchaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The sustainability purchase record that's associated with the purchase of sustainability credits, such as carbon credits. This field is a relationship field.
-   **Relationship Name**: SustainabilityPurchase
-   **Relationship Type**: Lookup
-   **Refers To**: SustainabilityPurchase

### TotalCost

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total amount spent on the credits.

### VintageYear

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year when the sustainability credits were issued.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [SustainabilityCreditFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [SustainabilityCreditHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [SustainabilityCreditShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

