---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b2639f37116a40769fba8297ffd8440cf2bb7533e9ac46a89d9c8de53a933eb
title: Locations and Location Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_locations_and_location_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_locations_and_location_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cfc003969d56b0e2511c984f6bf576636bfa01ff5a92a7f0fedb77a3693e238
description: Omnichannel Inventory aggregates inventory availability information across locations and location groups. Use the Omnichannel Inventory Console to add, edit, and delete locations, location groups, and location group assignments. Search, sort, and filter data in the list views, or customize the list views to show only the records or data that you want.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Locations and Location Groups

Omnichannel Inventory aggregates inventory availability information across locations and location groups. Use the Omnichannel Inventory Console to add, edit, and delete locations, location groups, and location group assignments. Search, sort, and filter data in the list views, or customize the list views to show only the records or data that you want.

Access the location list views from the navigation bar in the Omnichannel Inventory app or from the Location Management tab in the console.

- Locations: Represent physical locations—distribution centers, warehouses, or retail stores—where you have inventory available for fulfilling orders. View location details and location group assignments for the location. Assign a location to one or more location groups based on your fulfillment process.
- Location groups: Represent sets of related locations. A location group provides an aggregate view of inventory availability across multiple locations in the group. View location group details and a list of locations assigned to the group.
- Location group assignments: Represent the relationships between your locations and your location groups.

By providing inventory availability at the aggregate level across multiple locations and at the individual location level, you can segment and activate inventory within the storefronts of your choice.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_tip.png)

Tip Set up your locations and location groups before you upload inventory data to the Omnichannel Inventory service.

- **[Add Locations and Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_add_locations_and_groups.htm&release=264.0.0&type=5)**  
    Use the Omnichannel Inventory app to add locations, location groups, and location group assignments in this order.
- **[Manage Locations](https://help.salesforce.com/s/articleView?id=commerce.inv_locations.htm&release=264.0.0&type=5)**  
    Locations represent physical locations—distribution centers, warehouses, or retail stores—where you have inventory available for fulfilling orders. Manage them using the Omnichannel Inventory Console.
- **[Manage Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_location_groups.htm&release=264.0.0&type=5)**  
    Location groups represent sets of related locations. Assign locations to a location group. A location group provides an aggregate view of inventory availability across the locations in the group. Manage them using the Omnichannel Inventory Console.
- **[Shared Group Reservations](https://help.salesforce.com/s/articleView?id=commerce.inv_shared_group_reservations.htm&release=264.0.0&type=5)**  
    When an order is placed, Omnichannel Inventory reserves inventory to fill that order. Because a reservation can be held at a location group, the system considers that one or more of the group’s member locations can also be a member of another location group. Before the reservation is routed to an individual location, the system first attempts to allocate a location group reservation to individual locations that aren’t shared.
- **[View Commit Status](https://help.salesforce.com/s/articleView?id=commerce.inv_view_async_operations_logs.htm&release=264.0.0&type=5)**  
    Async Operation logs store information about each batch of changes that you commit to the Omnichannel Inventory service. Use the logs in the Omnichannel Inventory Console to view details about committed changes and to troubleshoot issues with failed commits.

#### See Also

- [Manage Location Groups](https://help.salesforce.com/s/articleView?id=commerce.inv_location_groups.htm&release=264.0.0&type=5 "Location groups represent sets of related locations. Assign locations to a location group. A location group provides an aggregate view of inventory availability across the locations in the group. Manage them using the Omnichannel Inventory Console.")
- [Omnichannel Inventory App](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_app.htm&release=264.0.0&type=5 "Use the Omnichannel Inventory app to view, add, and edit inventory SKU counts and manage locations, location groups, and location group assignments.")