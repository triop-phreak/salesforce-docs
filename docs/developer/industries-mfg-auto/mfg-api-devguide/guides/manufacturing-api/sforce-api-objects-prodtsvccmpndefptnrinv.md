---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c153d10cab1377cf9228474cf2bea91fbc4c3bc316de86cb4de3da69ed80f311
title: ProdtSvcCmpnDefPtnrInv
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-prodtsvccmpndefptnrinv.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-prodtsvccmpndefptnrinv.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59205e75fd72cd1125b7de32280f48aef90f41b2100246d3b66ccac2181dc892
products:
  - Manufacturing
---

# ProdtSvcCmpnDefPtnrInv

Represents information about the partner-held inventory of the items that are impacted by a product service campaign. Stores the granular details, such as inventory status and impacted unit count, facilitating simplified tracking and efficient execution of the product service campaign. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### InventoryStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of inventory at each partner location.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product service campaign definition partner inventory.

### PartnerAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account associated with the product service campaign definition partner inventory.

    This field is a relationship field.

-   **Relationship Name**: PartnerAccount
-   **Refers To**: Account

### PartnerType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The role of the partner associated with a product service campaign, such as a distributor or a dealer.

### PointOfContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The point of contact for the partner associated with a product service campaign.

    This field is a relationship field.

-   **Relationship Name**: PointOfContact
-   **Refers To**: Contact

### ProductItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unsold inventory of the partner associated with a product service campaign.

    This field is a relationship field.

-   **Relationship Name**: ProductItem
-   **Refers To**: ProductItem

### ProductSvcCampaignDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign definition associated with the product service campaign definition partner inventory.

    This field is a relationship field.

-   **Relationship Name**: ProductSvcCampaignDef
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductSvcCampaignDef (the master object)

### UnsoldInventoryQuantity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of unsold and impacted inventory units.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProdtSvcCmpnDefPtnrInvChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[ProdtSvcCmpnDefPtnrInvHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

