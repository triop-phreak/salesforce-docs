---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a8a2912e984924ed50ef71fe8639f0e1f132cec5dcfd6ec5589bb9d92dded11
title: Inventory Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_inventory_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_inventory_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72bb22a52477050318c4109f01986f414560d6da0f4ac1539c2e9b01c85ddef0
description: Learn about the Inventory objects and fields available for reporting in Order Management.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Inventory Objects

Learn about the Inventory objects and fields available for reporting in Order Management.

- **[Location Fields](https://help.salesforce.com/s/articleView?id=commerce.om_location_fields.htm&release=264.0.0&type=5)**  
    The Location object represents a location that fulfills orders, such as a warehouse or retail store.
- **[Location Group Fields](https://help.salesforce.com/s/articleView?id=commerce.om_location_group_fields.htm&release=264.0.0&type=5)**  
    The Location Group object represents a group of inventory locations. You can define location groups according to the logic of your business needs. For example, a location group can represent the warehouses in a geographic region, or it can include the fulfillment centers associated with a particular online storefront.
- **[Location Group Assignment Fields](https://help.salesforce.com/s/articleView?id=commerce.om_location_group_assignment_fields.htm&release=264.0.0&type=5)**  
    The Location Group Assignment object represents the relationship between a location and a location group that includes it. You can assign a location to multiple location groups. If a location is assigned to more than one location group, each group has a location group assignment object.