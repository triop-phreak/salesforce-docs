---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45c23b17f7e0d0641a6745e7647569d0e8d94b0d8f9d7e1d5a9e25629a505e11
title: Customize the Field Service Classic Dispatch Console Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_using_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_using_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64832f55798f15761c341b3da32f78232bad45ea79efd88f161c2f389216a280
description: Control the information shown on the Classic Dispatch Console map. By default, the map shows markers for all service resources whose appointments are loaded in the Gantt or appointment list.
products:
  - Field Service
release: "264"
---
# Customize the Field Service Classic Dispatch Console Map

Control the information shown on the Classic Dispatch Console map. By default, the map shows markers for all service resources whose appointments are loaded in the Gantt or appointment list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_map_overview.png)

To navigate to the Classic Dispatch Console map, from the App Launcher, find and open the **Field Service** app, and then click **Field Service**. Then, click the **Map** tab. To pop out the map and drag it anywhere within the Classic Dispatch Console, hover over the Map tab from the Gantt and click ![Pop-out icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_popout.png).

If you can’t see the map, ask your admin to enable sending geolocation and map data to Google and Apple from Field Service Settings in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

The Classic Dispatch Console map can appear different than the map displayed on service territory member detail pages because of a difference in geocoding granularity. As a rule, the Classic Dispatch Console map is more accurate.

By default, the map center is Los Angeles. This default can't be changed.

## Choose What Information is Shown

Click **Map Layers**, which opens on the Markers tab. Select the information to display for selected service resources:

- **Live Positions**: When a service resource updates a service appointment’s status from their mobile device, their coordinates are automatically recorded. Live Position shows the latest coordinates saved in the system.
- **Homebase**: The selected service resource’s home base, set on their detail page.
- **Service Appointments**: All service appointments that are assigned to the selected service resource and shown in the appointment list.
- **Service Territories**: The resource’s service territories.

## Choose Which Service Resources are Shown

Click **Map Layers**, then click the Service Resources tab. Use the search to select one or more service resources whose information you want displayed on the map.

## Display Report Data

Click **Map Layers**, then click the Reports tab. Select reports containing geolocation fields that you want to be displayed on the map. This way, you can view location-based standard or custom objects as separate map layers.

Only tabular reports in the Field Service Reports folder appear in the Reports tab. By default, the markers’ icons on the map are styled as the object type in the first column in the report. Up to 10 additional columns are visible inside the marker’s info window.

Up to 500 total report markers can be displayed on the Gantt map at one time. If a report has more than 500 markers, consider adding more filters.

When you use reports in the Classic Dispatch Console map, all report limitations apply. See [Reports and Dashboards Limits and Allocations](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_dashboards_limits.htm&language=en_US).

## Manage Map Polygons

Click **Map Layers**, then click the Polygons tab. Choose which polygons are displayed, customize their color-coding, and create polygons. You can also create and manage polygons from the Map Polygons tab in your Salesforce environment.

## View Traffic Conditions

Click **Traffic** at the top of the map to show traffic conditions.

- **[Customize Icons and Colors for Reports](https://help.salesforce.com/s/articleView?id=service.pfs_customize_reports_icons.htm&release=264.0.0&type=5)**  
    Give your reports contrast on the Gantt map by customizing their icons and colors. You can map any tabular report that has geolocation fields.

#### See Also

- [Customize Icons and Colors for Reports](https://help.salesforce.com/s/articleView?id=service.pfs_customize_reports_icons.htm&release=264.0.0&type=5 "Give your reports contrast on the Gantt map by customizing their icons and colors. You can map any tabular report that has geolocation fields.")