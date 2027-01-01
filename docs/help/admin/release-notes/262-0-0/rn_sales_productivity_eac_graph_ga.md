---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ddca63f523880814f0e928e518fd4f5212dce2623fda6542280ec5fda4b14cf
title: Upgrade Microsoft 365 Authentication in Einstein Activity Capture to Microsoft Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_productivity_eac_graph_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_graph_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb7d829822cb1972e1d87be8cd80bff0fa769613c15eb38253e641a773066da7
description: Transition your Einstein Activity Capture’s Microsoft Office 365 authentication to Microsoft Graph by August 3, 2026, to keep your data syncing without disruption when Microsoft retires Exchange Web Services (EWS) in October 2026. Microsoft Graph is the new, secure, and scalable standard for authentication. Proactive notifications and a single-click tool make the upgrade process smooth.
products:
  - Cross Cloud
release: "262"
---
# Upgrade Microsoft 365 Authentication in Einstein Activity Capture to Microsoft Graph

Transition your Einstein Activity Capture’s Microsoft Office 365 authentication to Microsoft Graph by August 3, 2026, to keep your data syncing without disruption when Microsoft retires Exchange Web Services (EWS) in October 2026. Microsoft Graph is the new, secure, and scalable standard for authentication. Proactive notifications and a single-click tool make the upgrade process smooth.

**Where:** This feature is available in Lightning Experience in Starter, Professional, Enterprise, Unlimited, Einstein 1 Sales, and Agentforce 1 Sales editions. It’s also available with the Einstein for Sales, Sales Engagement, and Revenue Intelligence add-ons.

**When:** This feature is available starting in February 2026.

**Who:** The upgrade is available if Einstein Activity Capture is configured to use Microsoft 365. If you’re setting up Einstein Activity Capture with Microsoft Office 365 starting in Spring ’26, you’re automatically authenticated by using Microsoft Graph.

**Why:** This upgrade is essential to align with Microsoft’s evolving security standards and to avoid potential disruptions as EWS reaches its end of life in October 2026. By transitioning to Microsoft Graph, Salesforce makes sure that your organization remains compliant and competitive, with improved support for modern features and enhanced user-level authentication.

**How:** Before and during the upgrade, make sure that your Azure admin has granted Microsoft Graph consent. Then, use the upgrade tool to authorize the connection and complete the transition.

![Einstein Activity Capture setting where you start the Microsoft Graph migration process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/rn_sales_productivity_eac_graph_upgrade.png)

If Einstein Activity Capture is configured to use User-Level OAuth, users must reconnect to their Microsoft 365 accounts to complete the connection upgrade.

#### See Also

- [Upgrade Microsoft 365 Authentication in Inbox to Microsoft Graph](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_inbox_graph_migration.htm&release=262.0.0&type=5 "Keep your emails, events, and contacts syncing without disruption by transitioning your Inbox’s Microsoft Office 365 connection to Microsoft Graph by October 1, 2026. Microsoft is retiring Exchange Web Services (EWS) in October 2026, making Microsoft Graph the new, secure, and scalable standard for authentication.")
- [_Salesforce Help:_ Migrate Einstein Activity Capture to Microsoft Graph](https://help.salesforce.com/s/articleView?id=sales.eac_ews_graph.htm&language=en_US)
- [_Microsoft:_ Deprecation of Exchange Web Services in Exchange Online](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online)