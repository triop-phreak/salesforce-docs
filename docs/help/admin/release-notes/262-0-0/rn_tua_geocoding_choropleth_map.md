---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d50292210f82d6ac18f2ab7eab4d33c1ecd67fc77cdabd335a956c8fd009614
title: Explore Geographic Trends with Choropleth Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_geocoding_choropleth_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_geocoding_choropleth_map.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f28e07fba4b0a98086a1b8f6d09eb6beb46b55d0338c7e5cca2ebc4d487399ec
description: Create choropleth maps in Tableau Next to compare data across geographic areas such as countries, states, counties, and cities. Visualize differences in values using color to quickly identify geographic hotspots and outliers. Explore the map interactively and zoom in for greater detail or zoom out for a broader picture.
products:
  - Cross Cloud
release: "262"
---
# Explore Geographic Trends with Choropleth Maps

Create choropleth maps in Tableau Next to compare data across geographic areas such as countries, states, counties, and cities. Visualize differences in values using color to quickly identify geographic hotspots and outliers. Explore the map interactively and zoom in for greater detail or zoom out for a broader picture.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, compare profit across states to quickly spot states with unusually high or low profit.

**How:** To set a field's geo role in the visualization builder, from the field's context menu, click **Edit Properties**. From the Data Type menu, select Geographic Role. Then, select the field's geo role, such as **State**.

![Settings to set geocoding for geographical field in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/tua_choropleth_geocoding.png)

To create a choropleth map, select **Map** from the Layout Type menu (1). Drag the geographical field to the Locations shelf. Select **Spatial** as the Marks type (3). Drag a measure, such as **Profit**, to **Color** (4).

![Settings to create choropleth map with geocoding in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/tua_choropleth_geocoded_map.png)