---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96ea8e3c96cd30eca22a9047a1a202d9dddeac4c7b4a33a847fb9c5ad1db35e
title: Working in the Field Service Classic Dispatch Console Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a22149bb3b4c44439a067092871c3b34a155784b6a92d1f37775c5d399b78e6
description: The Classic Dispatch Console map gives dispatchers a dynamic bird’s-eye view of their mobile workforce. Learn how to customize the map view and draw territories directly on the map.
products:
  - Field Service
release: "264"
---
# Working in the Field Service Classic Dispatch Console Map

The Classic Dispatch Console map gives dispatchers a dynamic bird’s-eye view of their mobile workforce. Learn how to customize the map view and draw territories directly on the map.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

- **[Customize the Field Service Classic Dispatch Console Map](https://help.salesforce.com/s/articleView?id=service.pfs_using_map.htm&release=264.0.0&type=5)**  
    Control the information shown on the Classic Dispatch Console map. By default, the map shows markers for all service resources whose appointments are loaded in the Gantt or appointment list.
- **[Enable Map Polygons in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_map_polygons_enable.htm&release=264.0.0&type=5)**  
    Set up and configure map polygons so you can draw your own territories directly on the map.
- **[Create and Manage Map Polygons](https://help.salesforce.com/s/articleView?id=service.pfs_map_polygons.htm&release=264.0.0&type=5)**  
    Draw your own Field Service territories directly on the map, then link them to your service territories. Polygons make it easy to mass-update all appointments within a specific geographic area.
- **[Import Service Territory Polygons in KML](https://help.salesforce.com/s/articleView?id=service.pfs_import_kml.htm&release=264.0.0&type=5)**  
    Map polygons represent the physical boundaries of a service territory in Field Service. While you can draw a polygon on the Classic Dispatch Console map, you can also import one in KML (Keyhole Markup Language). For example, cities may provide public KML files so you can create service territories whose boundaries correspond exactly to the city borders.

#### See Also

- [View a Field Service Resource’s Daily Travel Route](https://help.salesforce.com/s/articleView?id=service.pfs_travel_routes.htm&release=264.0.0&type=5 "The scheduling optimizer uses street-level routing to schedule your mobile worker’s day appropriately. On the day of service, the Field Service mobile app’s geocoding feature tracks the actual route taken. You can see both the planned and actual routes together on the resource map view.")
- [Set Up Routing for Travel Time Calculations](https://help.salesforce.com/s/articleView?id=service.pfs_streetlevelrouting.htm&release=264.0.0&type=5 "Salesforce Field Service routing calculates travel times to determine the best route for mobile workers traveling to service appointments. This way, your team can work efficiently and maintain service levels. Accurate routing is essential for optimal scheduling because it provides more accurate travel time predictions so that mobile workers can complete more jobs in less time. This improved accuracy reduces travel costs and improves customer satisfaction by ensuring timely arrivals.")