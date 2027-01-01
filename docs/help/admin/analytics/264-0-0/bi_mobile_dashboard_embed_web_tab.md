---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52958a4e69816d0096b3b80189e1d3202f26c339cdb15a26f39ac3eb5cbd3a8c
title: Access Dashboards Instantly as Navigation Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mobile_dashboard_embed_web_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_dashboard_embed_web_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ce2b02160b32195be0e6fbfe3dc78bc135c21b73aa39d9939cc0e575668598e
description: Add a dashboard to your users’ navigation so they can interact with it in any context.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Access Dashboards Instantly as Navigation Items

Add a dashboard to your users’ navigation so they can interact with it in any context.

When you make your dashboard into a navigation item, your users tap (1) and start interacting with the dashboard without waiting for it to launch.

![Web tab example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_web_tab_example.png)

1. To turn your dashboard into a navigation item, create a Lightning web tab, add your dashboard URL, and then add the tab to your users’ navigation.
2. From Setup, in the Quick Find box, enter Tabs, then select **Tabs**. Create and customize a web tab. For example, create a Sales Insights tab so your Sales team can access your interactive sales opportunity dashboard.
    
    ![Creating a web tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_web_tab_create.png)
3. Add your dashboard URL to the web tab. To get the dashboard URL, open it in desktop, select **Share**, and then select **GET URL.**
4. Paste the URL into your web tab, and then change analyticsContext from analyticsTab to webtab (2).
    
    ![Change URL context](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mobile_dashboard_web_tab_context.png)
5. Add the tab to your users’ navigation in Lightning App Builder. Now your users can instantly interact with the dashboard.

#### See Also

- [Create Web Tabs](https://help.salesforce.com/s/articleView?id=platform.creating_web_tabs.htm&type=5&language=en_US)
- [Lightning App Navigation Bar Items](https://help.salesforce.com/s/articleView?id=platform.customize_lex_nav_menus_create.htm&type=5&language=en_US)