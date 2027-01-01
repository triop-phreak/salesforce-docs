---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 844e8a414c6696a2886bfbdf9a1b735936006fbfde115613f0c7245ab392776d
title: Omnichannel Inventory Data Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_oci_data_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_oci_data_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15354271063946c92eeb369b133807baf204af054a67b41fb2dae9ec3ad81f41
description: The Omnichannel Inventory connector maps the data source objects to the data model objects (DMO) and establishes DMO relationships.
products:
  - Data 360
release: "264"
---
# Omnichannel Inventory Data Mappings

The Omnichannel Inventory connector maps the data source objects to the data model objects (DMO) and establishes DMO relationships.

The Omnichannel Inventory connecter creates these data streams in the Data Stream workspace in Data Cloud using this format.

- LocationGroupExclusion\_\[Omnichannel Inventory org name\]
- LocationInventory\_\[Omnichannel Inventory org name\]
- GroupInventory\_\[Omnichannel Inventory org name\]

Don’t remove these data streams. Removing them breaks the Omnichannel Inventory connection.

This table lists information about the source objects.

  
| Source Object | Description | Mapping Reference |
| --- | --- | --- |
| Location Group Product Exclusion Change | Represents a change to the Location Group Product Exclusion list. | [Location Group Product Exclusion Change Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_oci_locationgroupproductexclusionchange.htm) |
| Location Product Inventory Change | Represents a change to product inventory at a location. | [Location Product Inventory Change Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_oci_locationproductinventorychange.htm) |
| Location Group Product Inventory Change | Represents a change to product inventory at a location group. | [Location Group Product Inventory Change Mapping](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_oci_locationgroupproductinventorychange.htm) |

#### See Also

- [Set Up an Omnichannel Inventory Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_oci_connection.htm&release=264.0.0&type=5 "Ingest your Omnichannel Inventory data into Data 360 using the Omnichannel Inventory connector.")
- _Salesforce Help_: Set Up an Omnichannel Inventory Connection
- [_Salesforce Help_: Set Up Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_get_started_with_omnichannel_inventory.htm&type=5&language=en_US)