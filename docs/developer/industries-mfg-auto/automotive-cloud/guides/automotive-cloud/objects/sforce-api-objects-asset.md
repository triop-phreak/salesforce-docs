---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: beaaf1a338b61860197593f6aa877d036eb889f6cab25e3c2f2f61a759f33a7b
title: Automotive Cloud Fields on Asset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-asset.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b54b5506d39dc7556c3b3e298276061b96f3596d6bc61bb7aac0cc3e24625053
products:
  - Automotive
---

# Automotive Cloud Fields on Asset

Standard fields extend the Asset object for use in Automotive Cloud to represent information about each physical item that’s manufactured, installed, or sold, such as a vehicle, a part like a car engine, or an accessory like car seat covers. Use the VehicleId field on asset to represent an asset as a vehicle.

**See Also**  


-   [*Object Reference for the Salesforce Platform*: Asset](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asset.htm)

## Fields

### `VehicleId`

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The vehicle associated with the asset. This field is available in API version 56.0 and later. This field is a relationship field.
-   **Relationship Name**: Vehicle
-   **Relationship Type**: Lookup
-   **Refers To**: Vehicle

