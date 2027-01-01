---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c60681f8080f88a149dffd60547a6dc63f26b5fa9ec946c501e2e586d0870d0
title: Why Doesn't My Dashboard Display the Data I Expect?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/faq_dashboards_why_display_this_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.faq_dashboards_why_display_this_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c201ec3aaa750e81513157599639a16b3573aa51282837b6991340ebc11dab3
description: If you’re not seeing the data that you expect, refresh for the latest data, check that you have the right running user, and verify your dashboard data sources.
products:
  - Cross Cloud
release: "264"
---
# Why Doesn't My Dashboard Display the Data I Expect?

If you’re not seeing the data that you expect, refresh for the latest data, check that you have the right running user, and verify your dashboard data sources.

If your dashboard data doesn't look as you expect, check the following:

- Running user: Remember that you're viewing the dashboard from the perspective of the running user. What you see is based on that user's access rights. For dynamic dashboards, you can only see what you yourself can access.
- Refresh Dashboard: If you’re viewing old data, click **Refresh** to refresh your dashboard.
- Data sources: Verify that your data sources (reports, s-controls, or Visualforce pages) contain the information you want displayed in the dashboard.

For further information regarding dashboard running user and dashboard refresh, review the articles [Choose a Dashboard Running User](https://help.salesforce.com/s/articleView?id=analytics.dashboards_select_running_user.htm&release=264.0.0&type=5 "To specify which data to display in a dashboard, select a running user.") and [Refresh Dashboard Data](https://help.salesforce.com/s/articleView?id=analytics.dashboards_refresh.htm&release=264.0.0&type=5 "To get the most current data, refresh a dashboard at any time. The refresh updates the results for every user who has access to the dashboard. Changing filters on a dashboard also refreshes the dashboard, unless there’s existing cached data. You can view when the dashboard was last refreshed under Last Refreshed.").