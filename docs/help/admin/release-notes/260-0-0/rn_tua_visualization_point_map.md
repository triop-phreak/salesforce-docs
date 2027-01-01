---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 625059b0ab375c1506200d029ac729ce95531ba99e638c569818c29cf92d7d14
title: Analyze How Location Impacts Data with Point Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_point_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_point_map.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f6aac8095ff555097a8d54959115eb25d10f93b5931821cb0f7f08887920f1a
description: To evaluate how values vary across locations, plot latitude and longitude data in Tableau Next’s new map view. Uncover broader geographic trends by grouping or binning related data points. Or narrow your analysis to specific regions by applying filters in the map view.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Analyze How Location Impacts Data with Point Maps

To evaluate how values vary across locations, plot latitude and longitude data in Tableau Next’s new map view. Uncover broader geographic trends by grouping or binning related data points. Or narrow your analysis to specific regions by applying filters in the map view.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Who:** To enable this feature for your org, contact your Salesforce admin.

**Why:** For example, in a point map, compare how sales vary across locations to analyze market distribution. Size marks by sales to identify the largest markets. Group locations into sales ranges using bins, and color them to compare markets at a broader level.

**How:** To create a point map, select **Map** from the Layout menu in the widget toolbar (1). Click **\+ Add Location** (2). Enter a location name, then select latitude and longitude fields from your data source (3).

![Settings to create point map in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_create_mapview.png)

Use the mouse scroll wheel to zoom in and out. Hold the Shift key and drag to pan across the map.

![Point map in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_map_example.png)