---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b91818d28e418174951f154e72ac19f035b10bbbeeed4531179284fcdf399f0a
title: Native GIS for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_native_gis_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00ca493ea47ca4af3c3a531e18e54d55829f0416c36ccbf6367da17fa6445519
description: Equip mobile workers with an integrated geospatial information system (GIS) to help them assess environmental risks such as real-time weather conditions or power outage areas. Native GIS combines this external data with work execution details such as work order line items to provide a unified, interactive map view. To ensure reliability in remote areas, Native GIS intelligently manages offline map syncs, prompting mobile workers to download necessary coverage, or automatically updating data every 24 hours.
products:
  - Field Service
release: "264"
---
# Native GIS for the Field Service Mobile App

Equip mobile workers with an integrated geospatial information system (GIS) to help them assess environmental risks such as real-time weather conditions or power outage areas. Native GIS combines this external data with work execution details such as work order line items to provide a unified, interactive map view. To ensure reliability in remote areas, Native GIS intelligently manages offline map syncs, prompting mobile workers to download necessary coverage, or automatically updating data every 24 hours.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with the Asset Service Lifecycle Management add-on license, or in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The setup applies only to the ArcGIS online solution.

- **[Set Up ArcGIS for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_create_arcgis_webmap.htm&release=264.0.0&type=5)**  
    To use maps in the Field Service mobile app, first assign licenses. Then, create feature layers in the ArcGIS portal. Finally, assign them to maps, and define the authentication to use to access the map.
- **[Set Up Authentication in Salesforce for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_auth_setup.htm&release=264.0.0&type=5)**  
    Create authentication methods to authenticate mobile workers, and to authenticate the connector when syncing records with ArcGIS. You can either have a single authentication method for both your mobile workers and the connector, or you can define different authentication methods for each.
- **[Data Layers for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_data_layers.htm&release=264.0.0&type=5)**  
    Plot Salesforce data on Native GIS maps in the Field Service mobile app. On the Data Layers tab in Field Maps Settings, set up a connector to sync data to ArcGIS as a reference layer, or map related objects directly from Salesforce without syncing.
- **[Set Up a Native GIS Connector](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_connector_setup.htm&release=264.0.0&type=5)**  
    To view Salesforce objects on the map, define a connector to automatically sync the Salesforce data with the relevant ArcGIS hosted feature layer. Map Salesforce objects and fields with ArcGIS layers, and define how often the connector should run. To update data at different intervals, you can create multiple connectors for each type of sync interval.
- **[Set Up Related Objects for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_related_objects_setup.htm&release=264.0.0&type=5)**  
    Plot the records in a work order's related list on the map without syncing to ArcGIS. Choose the related object and record type, specify where its location comes from, and style the marker that mobile workers see.
- **[Set Up Map Assignments](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_map_assign_setup.htm&release=264.0.0&type=5)**  
    Configure which GIS maps mobile workers see in the Field Service mobile app. You can either assign a single map to all users, or assign different maps to different users.
- **[Create Map Actions for Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_create_map_action.htm&release=264.0.0&type=5)**  
    Save mobile workers time and improve location accuracy by letting them complete field tasks directly from the map. Set up map actions to assign geospatial drawing tools to work order actions and object actions, so that mobile workers can create records and update locations by tapping or drawing on the map instead of entering coordinates by hand.
- **[Assign Permissions to Mobile Workers for Accessing GIS Maps](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_assign_mobileworker_perm_to_access_gismaps.htm&release=264.0.0&type=5)**  
    Make sure that the following permissions are assigned to the mobile workers who must access GIS maps.
- **[Offline Maps](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_offline_maps.htm&release=264.0.0&type=5)**  
    Every 24 hours, the Field Service mobile app evaluates whether your offline map covers the locations for a mobile worker's upcoming service appointments. If the app detects that the map area is insufficient for the next 24 hours of work, it prompts them to replace the current map with a new one that includes the relevant area.