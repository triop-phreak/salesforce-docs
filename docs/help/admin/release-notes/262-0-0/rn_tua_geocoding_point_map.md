---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2a95d862f60e9619b374ba67acaf56d7897cee32c3bc463366de206155beb33
title: Create Point Maps from Geographic Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_geocoding_point_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_geocoding_point_map.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44dfd6009db599576c210010a76bb1437bcd26811d185e79a53385386417f339
description: Transform geographic data into interactive maps in Tableau Next to explore regional trends and patterns without manually entering latitude and longitude coordinates. Use geographic roles and hierarchies to simplify map authoring, organize related location fields, and distinguish between places with the same name. Also, navigate maps efficiently using map controls or keyboard shortcuts for common actions.
products:
  - Cross Cloud
release: "262"
---
# Create Point Maps from Geographic Fields

Transform geographic data into interactive maps in Tableau Next to explore regional trends and patterns without manually entering latitude and longitude coordinates. Use geographic roles and hierarchies to simplify map authoring, organize related location fields, and distinguish between places with the same name. Also, navigate maps efficiently using map controls or keyboard shortcuts for common actions.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Who:** To enable this feature for your org, contact your Salesforce admin.

**Why:** For example, create a point map that shows sales performance by city. Size marks by sales and color them by profit ratio to identify top-performing markets and underperforming regions, then zoom from a regional view to city-level detail to uncover growth opportunities.

**How:** To set a field's geo role in the visualization builder, from the field's context menu, click **Edit Properties**. From the Data Type menu, select Geographic Role. Then, select the field's geo role, such as **City**.

To create a point map, select **Map** from the Layout menu in the widget toolbar (1). Drag a geographical hierarchy or field to the Locations shelf. Use the map controls (3) or keyboard shortcuts to zoom, pan, pin locations, and reset the map view.

![Settings to create point map with geocoding in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tuaviz_geocode.png)