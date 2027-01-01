---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ded216c3bc8e77418b410ec3381da5ff7a16b9210ce95989252106dcfcf5031a
title: Upgrade Microsoft 365 Authentication in Inbox to Microsoft Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_productivity_inbox_graph_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_inbox_graph_migration.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 903227984b635819755bb5a4326a192b64f33feaec8f98be8a861f03b410d7fd
description: Transition your Inbox’s Microsoft 365 authentication method from Exchange Web Services (EWS) to Microsoft Graph, which is more modern, secure, and scalable. Microsoft is retiring EWS in October 2026, so switch to Microsoft Graph to avoid service disruption.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Upgrade Microsoft 365 Authentication in Inbox to Microsoft Graph

Transition your Inbox’s Microsoft 365 authentication method from Exchange Web Services (EWS) to Microsoft Graph, which is more modern, secure, and scalable. Microsoft is retiring EWS in October 2026, so switch to Microsoft Graph to avoid service disruption.

**Where:** This change applies to Lightning Experience in all editions.

**When:** This feature is available starting in February 2026.

**Who:** The update and migration is available if Inbox and Einstein Activity is set up to use Microsoft 365. If you’re setting up Inbox with Microsoft 365 starting in Spring ’26, you’re automatically authenticated by using Microsoft Graph.

**Why:** This migration is essential to align with Microsoft’s evolving security standards and to avoid potential disruptions as EWS reaches its end of life in October 2026. By transitioning to Microsoft Graph, Salesforce makes sure that your organization remains compliant and competitive, with improved support for modern features and enhanced user-level authentication.

**How:** Before and during migration, make sure that your Azure admin has granted Microsoft Graph consent. Then, use the upgrade tool to complete the upgrade. Users are required to reconnect to their Microsoft 365 accounts to complete the connection transition.

![Inbox setting where you start the Microsoft Graph migration process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/sales/rn_sales_productivity_inbox_graph_upgrade.png)

#### See Also

- [Upgrade Microsoft 365 Authentication in Einstein Activity Capture to Microsoft Graph](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_graph_ga.htm&release=260&type=5 "Transition your Einstein Activity Capture’s Microsoft 365 authentication from Exchange Web Services (EWS) to Microsoft Graph, which is more modern, secure, and scalable. Microsoft is retiring EWS in October 2026, so switch to Microsoft Graph to avoid service disruption. Proactive notifications and a single-click tool make the migration process smooth.")
- [_Salesforce Help:_ Migrate Inbox to Microsoft Graph](https://help.salesforce.com/s/articleView?id=sales.inbox_graph_migration.htm&language=en_US)
- [Deprecation of Exchange Web Services in Exchange Online](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online)