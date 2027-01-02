---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d26fbaa0050ebf00d331b4950b2b22242ad90a7500b89b3d860b121dfacd2d1b
title: ProductSvcCampaignDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-productsvccampaigndef.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-productsvccampaigndef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: accb9e8f87fb4b7e747aeb6006448bb07981a4bf0c26c3cedc598710efa2fc08
products:
  - Manufacturing
---

# ProductSvcCampaignDef

Represents information about the product or part that is impacted in a product service campaign. Stores the granular details related to product faults, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessBrandId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the business brand on the product record related to the product service campaign definition.

    This field is a relationship field.

-   **Relationship Name**: BusinessBrand
-   **Refers To**: BusinessBrand

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the product service campaign definition.

### EndingSerialNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The serial number of the last impacted item in a serialized batch of items associated with a product service campaign.

### ImpactedUnitCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The actual number of units impacted of the product service campaign definition.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MakeName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the make name on the product record related to the product service campaign definition.

### ManufacturerLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location of the manufacturer associated with the product service campaign definition.

    This field is a relationship field.

-   **Relationship Name**: ManufacturerLocation
-   **Refers To**: Location

### ModelName

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the model name on the product record related to the product service campaign definition.

### ModelYear

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the model year on the product record related to the product service campaign definition.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product service campaign definition.

### ProductId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The impacted product of a product service campaign.

    This field is a relationship field.

-   **Relationship Name**: Product
-   **Refers To**: Product2

### ProductSvcCampaignGrpDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign group definition associated with the product service campaign definition.

    This field is a relationship field.

-   **Relationship Name**: ProductSvcCampaignGrpDef
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductSvcCampaignGrpDef (the master object)

### ProductionEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when a manufacturer ended production for a faulty product associated with a product service campaign.

### ProductionStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when a manufacturer began production for a faulty product associated with a product service campaign.

### StartingSerialNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The serial number of the first impacted item in a serialized batch of items associated with a product service campaign.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProductSvcCampaignDefChangeEvent](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[ProductSvcCampaignDefHistory](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

