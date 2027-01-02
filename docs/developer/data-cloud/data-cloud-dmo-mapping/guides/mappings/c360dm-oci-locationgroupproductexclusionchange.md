---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98aba262fd3dd52a01151a3651c1995d94b05e116736c0cc3ad5bc1cf03e9f84
title: "Commerce: Location Group Product Exclusion Change Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-oci-locationgroupproductexclusionchange.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-oci-locationgroupproductexclusionchange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2768166928a7c0b0a3cd7cba3dbbad5921c8b7acd3679125bc4fb940a1ed4743
products:
  - Data 360
---
# Commerce: Location Group Product Exclusion Change Mapping

The Omnichannel Inventory connector for Data 360 automatically maps the data source objects to the data model objects (DMO) and establishes DMO relationships. The Location Group Product Exclusion Change object represents a change to the Location Group Product Exclusion list.

## Usage and Data Bundle

These mappings are used to power Commerce Intelligence visualizations of inventory performance metrics.

Bundle:

- Salesforce CDP Salesforce Commerce

## DLO to DMO Mapping

These data mappings relate to the Location Group Product Exclusion Change object used with the Omnichannel Inventory connector.

| DLO Field                                                                                     | DLO Field Data Type | DMO                                     | DMO Field Name                  |
| --------------------------------------------------------------------------------------------- | ------------------- | --------------------------------------- | ------------------------------- |
| Location_Grp_Product_Exclusion_Change_Id (`CONCAT(Group, SKU, Location, Last_Modified_Date)`) | text                | Location Group Product Exclusion Change | Id                              |
| SKU                                                                                           | text                | Location Group Product Exclusion Change | SKUNumber                       |
| Last_Modified_Date                                                                            | dateTime            | Location Group Product Exclusion Change | ChangeDateTime                  |
| Is_Deleted                                                                                    | boolean             | Location Group Product Exclusion Change | IsDeleted                       |
| Group                                                                                         | text                | Location Group Product Exclusion Change | ExternalLocationGroupIdentifier |
| Location                                                                                      | text                | Location Group Product Exclusion Change | ExternalLocationIdentifier      |
