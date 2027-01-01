---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5523c0b69852b66ae81b7dc5eca2d4e4a3c823576c2c554c81fe03d2b278f9c
title: Enable Mobile Access with Embedded Tableau Next Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_dashboard_lightning_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dashboard_lightning_mobile.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4acdbeb824de86a525b492ba9bd35adb33bf259a92caafece1e30445080577cc
description: View embedded Tableau Next dashboards on mobile devices directly within Lightning pages. Widgets automatically adjust to compact screen sizes to deliver optimal readability and layouts on phones. This update bridges the gap for mobile users, ensuring consistent data access and informed decision-making anywhere.
products:
  - Cross Cloud
release: "262"
---
# Enable Mobile Access with Embedded Tableau Next Dashboards

View embedded Tableau Next dashboards on mobile devices directly within Lightning pages. Widgets automatically adjust to compact screen sizes to deliver optimal readability and layouts on phones. This update bridges the gap for mobile users, ensuring consistent data access and informed decision-making anywhere.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** Open the Lightning App Builder and select the page you want to update. Find the Tableau Next Dashboard component and add it to the page.

![Tableau Next Dashboard component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_dashboard_lightning_mobile.png)

In the component configurations, click **Dashboard** and select the dashboard you want to show.

![Searching for a dashboard for the lightning web component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_dashboard_lightning_mobile_2.png)

Adjust the presentation with the Height option, and use Hide Dashboard Header to obscure the name from the page layout. Select the **Phone**. The dashboard rearranges into a single column for phone devices.

![Searching for a dashboard for the lightning web component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_dashboard_lightning_mobile_3.png)

#### See Also

- [_Salesforce Help_: Optimize Dashboard Visibility for Mobile Devices](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_lwc_mobile.htm&language=en_US)