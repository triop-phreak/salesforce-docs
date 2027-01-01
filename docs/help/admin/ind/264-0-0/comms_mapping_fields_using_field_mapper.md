---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e237d7ebf57eb9daf1aa47b188b593971b112be14c89693f78c60f01d467302
title: Mapping Fields Using Field Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_mapping_fields_using_field_mapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_mapping_fields_using_field_mapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b2390062aa1fddc8370f04ed317affbfba50596ca5caf45963a4bee8ef787b5
description: Field Mapper is a custom field mapping tool to map fields between the Opportunity, Quote, Order, and Asset objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Mapping Fields Using Field Mapper

Field Mapper is a custom field mapping tool to map fields between the Opportunity, Quote, Order, and Asset objects.

​Salesforce Industries Communications, Media, and Energy supports cross-line item (XLI) actions, in which line items move from an opportunity to a quote to an order to an asset and then back again. The actions move order information between objects and support moving data to or from any object.

Field Mapper supports the CPQ process to enable data movement between objects. You can move order information between objects. You can move additional fields to each object by mapping fields from one object to fields on another object. Using Field Mapper, you can move any field from any source object to any field of the same type in any destination object.

From the **Service Assets** related list on an Account record, you can change one or more assets back to an order or a quote.

![The Change to Order and Change to Quote buttons for the Service Assets related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_serviceassets.jpg)

When an order is complete, you can create assets from the products within an order.

![The Create Assets button in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/productsassests.png)

You can create a quote from an opportunity.

![The Create Quote button in the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/createquote.png)

For information on resetting the mappings to the out of box defaults and picking up any new fields that have been added to the data model, see [Field Maps Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_field_maps_maintenance.htm&type=5&language=en_US).

- **[Adding a New Field to Field Mapper](https://help.salesforce.com/s/articleView?id=ind.comms_adding_a_new_field_to_field_mapper.htm&release=264.0.0&type=5)**  
    Field Mapper is preconfigured to map all the available fields between objects. If you add fields to the Asset, Opportunity, Quote, or Order objects, use Field Mapper to map them between objects.
- **[Configure Custom Field Map for Standard Cart APIs](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_custom_field_map_for_standard_cart_apis.htm&release=264.0.0&type=5)**  
    You can define, configure, and activate the Standard API Fields, Field Set, which controls the fields used by the Standard Cart APIs.
- **[Adding a Filter to Field Mapper](https://help.salesforce.com/s/articleView?id=ind.comms_adding_a_filter_to_field_mapper.htm&release=264.0.0&type=5)**  
    You can filter or limit source fields based on the configured conditions.
- **[Editing Field Mappings](https://help.salesforce.com/s/articleView?id=ind.comms_editing_field_mappings.htm&release=264.0.0&type=5)**  
    You can go to the Field Mapper and select the field mappings you want to edit for the objects involved.
- **[Mapping Fields for Asset-Based Ordering](https://help.salesforce.com/s/articleView?id=ind.comms_mapping_fields_for_asset_based_ordering.htm&release=264.0.0&type=5)**  
    Asset-based ordering uses Field Mapper to move data between opportunities, orders, quotes, and assets.