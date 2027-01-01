---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c651e6f15e3ee0d4721265a0f21008be150734d90d54c23d1891bcf740c83257
title: Upgrade Microsoft 365 Authentication in Einstein Activity Capture to Microsoft Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_productivity_eac_graph_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_graph_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79a255b930f5773cf1bc3cac732bc4645a15a76c4aa7238b9c47cd6fcd072feb
description: Transition your Einstein Activity Capture’s Microsoft 365 authentication from Exchange Web Services (EWS) to Microsoft Graph, which is more modern, secure, and scalable. Microsoft is retiring EWS in October 2026, so switch to Microsoft Graph to avoid service disruption. Proactive notifications and a single-click tool make the migration process smooth.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Upgrade Microsoft 365 Authentication in Einstein Activity Capture to Microsoft Graph

Transition your Einstein Activity Capture’s Microsoft 365 authentication from Exchange Web Services (EWS) to Microsoft Graph, which is more modern, secure, and scalable. Microsoft is retiring EWS in October 2026, so switch to Microsoft Graph to avoid service disruption. Proactive notifications and a single-click tool make the migration process smooth.

**Where:** This feature is available in Lightning Experience in Starter, Professional, Enterprise, Unlimited, Einstein 1 Sales, and Agentforce 1 Sales editions. It’s also available with the Einstein for Sales, Sales Engagement, and Revenue Intelligence add-ons.

**When:** This feature is available starting in February 2026.

**Who:** The update is available if Einstein Activity Capture is configured to use Microsoft 365. If you’re setting up Einstein Activity Capture with Microsoft 365 starting in Spring ’26, you’re automatically authenticated by using Microsoft Graph.

**Why:** This migration is essential to align with Microsoft’s evolving security standards and to avoid potential disruptions as EWS reaches its end of life in October 2026. By transitioning to Microsoft Graph, Salesforce makes sure that your organization remains compliant and competitive, with improved support for modern features and enhanced user-level authentication.

**How:** Before and during migration, make sure that your Azure admin has granted Microsoft Graph consent. Then, use the upgrade tool to complete the upgrade.

![Einstein Activity Capture setting where you start the Microsoft Graph migration process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/rn_sales_productivity_eac_graph_upgrade.png)

If Einstein Activity Capture is configured to use User-Level OAuth, users must reconnect to their Microsoft 365 accounts to complete the connection migration.

#### See Also

- [Upgrade Microsoft 365 Authentication in Inbox to Microsoft Graph](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_inbox_graph_migration.htm&release=260&type=5 "Transition your Inbox’s Microsoft 365 authentication method from Exchange Web Services (EWS) to Microsoft Graph, which is more modern, secure, and scalable. Microsoft is retiring EWS in October 2026, so switch to Microsoft Graph to avoid service disruption.")
- [_Salesforce Help:_ Upgrade Einstein Activity Capture to Microsoft Graph](https://help.salesforce.com/s/articleView?id=sales.eac_ews_graph.htm&language=en_US)
- [Deprecation of Exchange Web Services in Exchange Online](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online)