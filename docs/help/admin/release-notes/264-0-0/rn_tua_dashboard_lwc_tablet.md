---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c3a0ca16f88f5f8203f712435101a9e2ca91cb27616b4e7b45c84e08a5a2b7
title: Show Embedded Dashboards on Tablets and Customized Header Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_dashboard_lwc_tablet.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dashboard_lwc_tablet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd7c9fc418357ca3874cb7812d9e9370d92bb502366546b89f595e9afc57dec4
description: Deliver mobile analytics and cleaner page layouts by embedding dashboards that render correctly on tablet devices. Reduce visual clutter by hiding the dashboard title without removing essential user actions, such as download as image. You can configure these header preferences directly within the app builder to customize the workspace layout. Embedded dashboards previously blocked tablet rendering and lacked independent title visibility settings.
products:
  - Cross Cloud
release: "264"
---
# Show Embedded Dashboards on Tablets and Customized Header Controls

Deliver mobile analytics and cleaner page layouts by embedding dashboards that render correctly on tablet devices. Reduce visual clutter by hiding the dashboard title without removing essential user actions, such as download as image. You can configure these header preferences directly within the app builder to customize the workspace layout. Embedded dashboards previously blocked tablet rendering and lacked independent title visibility settings.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In Lightning App Builder, add the Tableau Next Dashboard component to a page and select your dashboard. To hide the dashboard title while leaving action buttons active, click **Hide Dashboard Header** in the dashboard properties. Select a **Tablet** option from the display mode dropdown in the top header to preview tablet rendering, then save and activate the page.