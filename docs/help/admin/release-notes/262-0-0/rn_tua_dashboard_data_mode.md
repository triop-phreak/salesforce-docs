---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eab5b2e8d0301d55bf61116578abe378b44fb66a7b6e353a5af62a97e9c0fe21
title: Optimize Tableau Next Dashboard Loading with Configurable Data Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_dashboard_data_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dashboard_data_mode.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f56bac76f3c39be145290eaeceb560e3c169264c68df95201e37e51ec944c076
description: Ensure rapid loading for embedded overview dashboards to improve the user experience and reduce system overhead. You can now switch entire dashboards to cached mode, which uses stored query results rather than triggering expensive live updates for every page load. This approach provides a performance boost for frequently visited pages while maintaining the option to bypass the cache for urgent data needs.
products:
  - Cross Cloud
release: "262"
---
# Optimize Tableau Next Dashboard Loading with Configurable Data Modes

Ensure rapid loading for embedded overview dashboards to improve the user experience and reduce system overhead. You can now switch entire dashboards to cached mode, which uses stored query results rather than triggering expensive live updates for every page load. This approach provides a performance boost for frequently visited pages while maintaining the option to bypass the cache for urgent data needs.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To enable caching for your dashboard, edit the dashboard and select Enable Cache from the Actions menu. The dashboard cache is enabled for 30 minutes before it refreshes automatically.

![Selecting Enable Query Cache from the Actions menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_dashboard_data_mode.png)

#### See Also

- [_Salesforce Help_: Optimize Tableau Next Dashboard Loading with Configurable Data Modes](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_data_mode.htm&language=en_US)