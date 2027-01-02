---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 838c42a3f7fd02541cb42df1d086355ce03d26938e6ab5255d170b91485bc980
title: ProductSvcCampaignDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-productsvccampaigndef.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-productsvccampaigndef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81d9e5bc2008f7e93245aa24c26d609821055e66f4e6f421bd8a761dabe29abf
products:
  - Automotive
---

# ProductSvcCampaignDef

Represents information about the product or part that is impacted in a product service campaign. Stores the granular details related to product faults, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `BusinessBrandId`

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the business brand on the product record related to the product service campaign definition. This field is a relationship field.
-   **Relationship Name**: BusinessBrand
-   **Refers To**: BusinessBrand

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the product service campaign definition.

### `EndingSerialNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The serial number of the last impacted item in a serialized batch of items associated with a product service campaign.

### `ImpactedUnitCount`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The actual number of units impacted of the product service campaign definition.

### `MakeName`

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the make name on the product record related to the product service campaign definition.

### `ManufacturerLocationId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location of the manufacturer associated with the product service campaign definition. This field is a relationship field.
-   **Relationship Name**: ManufacturerLocation
-   **Refers To**: Location

### `ModelName`

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the model name on the product record related to the product service campaign definition.

### `ModelYear`

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Auto-populated based on the model year on the product record related to the product service campaign definition.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the product service campaign definition.

### `ProductId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The impacted product of a product service campaign. This field is a relationship field.
-   **Relationship Name**: Product
-   **Refers To**: Product2

### `ProductSvcCampaignGrpDefId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product service campaign group definition associated with the product service campaign definition. This field is a relationship field.
-   **Relationship Name**: ProductSvcCampaignGrpDef
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductSvcCampaignGrpDef (the master object)

### `ProductionEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when a manufacturer ended production for a faulty product associated with a product service campaign.

### `ProductionStartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when a manufacturer began production for a faulty product associated with a product service campaign.

### `StartingSerialNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The serial number of the first impacted item in a serialized batch of items associated with a product service campaign.

