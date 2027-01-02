---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d8fbcf95308f78219dc85f674aadb6191195e52f53b718f2a415f2ef35219ff
title: "Commerce: Location Group Product Inventory Change Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-oci-locationgroupproductinventorychange.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-oci-locationgroupproductinventorychange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1039167e43773f7906f280b30aa93d7a3287973c9ede7aa8e5cc5a43e5059d69
products:
  - Data 360
---
# Commerce: Location Group Product Inventory Change Mapping

The Omnichannel Inventory connector for Data 360 automatically maps the data source objects to the data model objects (DMO) and establishes DMO relationships. The Location Group Product Inventory Change object represents a change to product inventory at a location group.

## Usage and Data Bundle

These mappings are used to power Commerce Intelligence visualizations of inventory performance metrics.

Bundle:

- Salesforce CDP Salesforce Commerce

## DLO to DMO Mapping

These data mappings relate to the Location Group Product Inventory Change object used with the Omnichannel Inventory connector.

| DLO Field                                                                           | DLO Field Data Type | DMO                                     | DMO Field Name                  |
| ----------------------------------------------------------------------------------- | ------------------- | --------------------------------------- | ------------------------------- |
| Location_Grp_Product_Inventory_Change_Id (`CONCAT(Group, SKU, Last_Modified_Date)`) | text                | Location Group Product Inventory Change | Id                              |
| Available_to_Fulfill                                                                | number              | Location Group Product Inventory Change | AvailableToFulfillQuantity      |
| Available_to_Order                                                                  | number              | Location Group Product Inventory Change | AvailableToOrderQuantity        |
| On_Hand                                                                             | number              | Location Group Product Inventory Change | OnHandQuantity                  |
| SKU                                                                                 | text                | Location Group Product Inventory Change | SKUNumber                       |
| Last_Modified_Date                                                                  | dateTime            | Location Group Product Inventory Change | ChangeDateTime                  |
| Group                                                                               | text                | Location Group Product Inventory Change | ExternalLocationGroupIdentifier |
| Is_Deleted                                                                          | boolean             | Location Group Product Inventory Change | IsDeleted                       |
| Soft_Reserved                                                                       | number              | Location Group Product Inventory Change | GroupReservedQuantity           |
| Reserved                                                                            | number              | Location Group Product Inventory Change | ReservedQuantity                |
| Shared_Soft_Reserved                                                                | number              | Location Group Product Inventory Change | SharedGroupReservedQuantity     |
| Safety_Stock_Count                                                                  | number              | Location Group Product Inventory Change | SafetyStockQuantity             |
