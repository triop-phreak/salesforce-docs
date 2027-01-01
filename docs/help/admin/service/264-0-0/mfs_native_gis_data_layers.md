---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8affdd3a948794024cc907b15b48a3aae7ff8048ee438fe5662d2f3e758b714c
title: Data Layers for Native GIS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_native_gis_data_layers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_data_layers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5add33f2850dc29a3dafbd9ab1745bec03bf316dcb6117c870983e2c32c7032a
description: Plot Salesforce data on Native GIS maps in the Field Service mobile app. On the Data Layers tab in Field Maps Settings, set up a connector to sync data to ArcGIS as a reference layer, or map related objects directly from Salesforce without syncing.
products:
  - Field Service
release: "264"
---
# Data Layers for Native GIS

Plot Salesforce data on Native GIS maps in the Field Service mobile app. On the Data Layers tab in Field Maps Settings, set up a connector to sync data to ArcGIS as a reference layer, or map related objects directly from Salesforce without syncing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition with the Asset Service Lifecycle Management add-on license, or in <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Data layers are map overlays that show different types of information. Use a connector to sync Salesforce data to ArcGIS as a reference layer for geospatial analysis. Or, to skip syncing, map related objects directly from Salesforce. To set up either kind of Salesforce data layer, from Setup, find and select **Field Maps Settings**, and open the **Data Layers** tab. The tab has a Connectors section and a Related Objects section, each with its own list and a button to add a data layer.

## Connectors

A connector pushes Salesforce records to a hosted feature layer in ArcGIS, where they form a reference layer. Because the records live in ArcGIS, mobile workers view them on the map even when the records aren't primed on the device through Briefcase. The app makes reference-layer records available through the ArcGIS SDK instead. Before any reference-layer records appear, set up Briefcase for the object and prime at least one record in the app. Connectors suit static, high-volume data that exceeds the app's offline priming limits, such as Assets that mobile workers reference across many work orders.

The connector treats Salesforce as the source of truth and syncs one way, on a schedule that you define. So that the app recognizes the synced records as Salesforce records, you add four fields to the ArcGIS feature layer: Object Name, Record ID, Last Modified, and Record Type. When mobile workers tap a record in a reference layer, they see the record's Salesforce details and can create or update it. Set up connectors in the Connectors section of the Data Layers tab. See [Set Up a Native GIS Connector](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_connector_setup.htm&release=264.0.0&type=5 "To view Salesforce objects on the map, define a connector to automatically sync the Salesforce data with the relevant ArcGIS hosted feature layer. Map Salesforce objects and fields with ArcGIS layers, and define how often the connector should run. To update data at different intervals, you can create multiple connectors for each type of sync interval.").

## Related Objects

Related objects plot the records in a work order's related list directly on the map, without syncing to ArcGIS. A related object always links to the work order, such as work order line items or a custom object whose records tie to the work order. Because related objects use the app's priming mechanism instead of syncing to ArcGIS, mobile workers always work from current Salesforce data. Related objects suit dynamic data that changes with the work.

A record's location comes either from a field on the record itself or from a lookup to another object that holds the coordinates. Mobile workers can view and create or update these records, and they see the full Salesforce layout for a related record. Set up related objects in the Related Objects section of the Data Layers tab. See [Set Up Related Objects for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_related_objects_setup.htm&release=264.0.0&type=5 "Plot the records in a work order's related list on the map without syncing to ArcGIS. Choose the related object and record type, specify where its location comes from, and style the marker that mobile workers see.").

## When to Use Connectors or Related Objects

Choose a data layer based on how the data changes and how much of it there is.

- Use a **connector** for static, high-volume data that exceeds the app's offline priming limits, such as Assets. The connector pushes the data to ArcGIS so that mobile workers view it offline without priming every record. For example, use a connector to show nearby assets that aren't associated with the work order, so that mobile workers view them in a geospatial context.
- Use **related objects** for dynamic data tied to the work, such as records in a work order's related list. Related objects use the app's priming mechanism and don't require a sync, so mobile workers always work from current Salesforce data. For example, use related objects to plot the work order line items or the assets associated with the work.

Native GIS maps can also show view-only data from external ArcGIS feature layers that don't represent Salesforce records. Mobile workers see a pop-up for those records but can't act on them. You add external feature layers to the web map in the ArcGIS portal, not on the Data Layers tab. See [Set Up ArcGIS for Native GIS](https://help.salesforce.com/s/articleView?id=service.mfs_native_gis_create_arcgis_webmap.htm&release=264.0.0&type=5 "To use maps in the Field Service mobile app, first assign licenses. Then, create feature layers in the ArcGIS portal. Finally, assign them to maps, and define the authentication to use to access the map.").

## Supported Geometry Types

Connectors and related objects both plot points, lines, and polygons on the map. A record's location field determines the shape:

- For points, use a geolocation field.
- For lines and polygons, use a text field that contains GeoJSON in the Feature format, not the FeatureCollection format.

Other geometry types can appear on the map but can't be created or updated.