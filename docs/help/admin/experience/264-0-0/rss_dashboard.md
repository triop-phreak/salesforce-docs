---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb3700b46e6e789956a7feeadc43dab8f60fac7295c86867fcbbd8148ee1e432
title: Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b1316e1ed084d13f170f4795b4c10f24d94d16108307adf12ebc3574d0b142d
description: Use the Dashboard component to add dashboards you set up in your org’s public folder to your site’s pages.
products:
  - Experiences
release: "264"
---
# Dashboard

Use the Dashboard component to add dashboards you set up in your org’s public folder to your site’s pages.

1. Select the **Dashboard** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
     
    | Property | Details |
    | --- | --- |
    | Dashboard Name | Select an available dashboard. |
    | Height | Adjust the height of the dashboard. Column width controls the dashboard width. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Dashboard component:

![Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/dashboard.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Members can’t change the dashboard’s running user in the site. This view is read only.
- The refresh button isn’t available in Experience Builder sites on mobile devices.
- Dashboards data is automatically refreshed when viewed in Experience Sites.
- Starting Spring '25, the developer name is supported for Dashboards. However, the Dashboard component won't render on the site if it's in a private folder (This can happen if you move the dashboard to a private folder after adding it to a site) or if it contains a duplicate developer name. In both cases, you can't retrieve the Dashboard ID.