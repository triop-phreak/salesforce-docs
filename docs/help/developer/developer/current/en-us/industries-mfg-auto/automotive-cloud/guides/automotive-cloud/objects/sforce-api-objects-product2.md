---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 514dc358eefc1b46f63b12ce2c75711ef831be9d096c616b26ce8c97af33e558
title: Automotive Cloud Fields on Product2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-product2.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-product2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3db1a4a27a9103097e32c9538708f46daa6e7f18670d918a14e7c07b58c257b6
products:
  - Automotive
---

# Automotive Cloud Fields on Product2

Standard fields extend the Product2 object for use in Automotive Cloud to represent information about vehicle models, parts, and accessories.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: Product2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_product2.htm?q=Product2)

## Fields

### `AvailabilityDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the part is used in the vehicle or is made available for sale. This field is available in API version 56.0 and later.

### `BusinessBrandId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The brand associated with this vehicle. This field is available in API version 56.0 and later. This field is a relationship field.
-   **Relationship Name**: BusinessBrand
-   **Relationship Type**: Lookup
-   **Refers To**: BusinessBrand

### `DiscontinuedDate`

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date from when the part can’t be used in the vehicle or sold. This field is available in API version 56.0 and later.

### `HarmonizedSystemCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The harmonized system code that’s assigned to the vehicle or a part used in the vehicle. This field is available in API version 56.0 and later.

### `HarmonizedTariffSchedCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The harmonized tariff schedule code that’s assigned to the vehicle or a part used in the vehicle. This field is available in API version 56.0 and later.

### `IsCertified`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the part that’s installed as an accessory in the vehicle is certified (true) or not (false). This field is available in API version 56.0 and later. The default value is `false`.

### `IsEnvrPrtcRegCompliant`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the product is compliant with the environment protection regulations or not. This field is available in API version 56.0 and later. The default value is `false`.

### `MakeName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the make name of the product. This field is available in API version 56.0 and later.

### `ManufacturerName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The manufacturer name for the part used in the vehicle. This field is available in API version 56.0 and later.

### `ManufacturerPartNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unique number assigned by the manufacturer to identify the part. This field is available in API version 56.0 and later.

### `ModelName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the model name of the vehicle. This field is available in API version 56.0 and later.

### `ModelYear`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year when the model of the vehicle was first launched. This field is available in API version 56.0 and later.

### `ModelYearVersion`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The specific iteration of a product introduced in a given model year.

### `ProductCategoryCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The part category associated with the vehicle. This field is available in API version 56.0 and later.

### `ProductLineCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The vehicle category associated with the part. This field is available in API version 56.0 and later.

### `UniversalProductCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The universal product code used to track the part used in the vehicle. This field is available in API version 56.0 and later.

### `VehicleTrimLevel`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The trim levels supported by the vehicle model. This field is available in API version 56.0 and later.

### `VersionName`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The version name associated with the vehicle model. This field is available in API version 56.0 and later.

