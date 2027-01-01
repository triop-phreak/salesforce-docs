---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcd9c40abfa08aea8044341c4554070d6a8c3f4c124ad8e038754c8e5f53a0be
title: Gain Visibility Into User Interactions with Tableau Next Auditing (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_auditing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_auditing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5551f69e4fcf65412f2e14867e13b1f8aaf4383208a0b752095bf0e1b84622ba
description: Track and analyze user activity within Tableau Next. With the new auditing feature enabled, user interaction events are collected into a data object. You can then analyze the data in Tableau Next, and use your audit trail for compliance and governance purposes.
products:
  - Cross Cloud
release: "262"
---
# Gain Visibility Into User Interactions with Tableau Next Auditing (Beta)

Track and analyze user activity within Tableau Next. With the new auditing feature enabled, user interaction events are collected into a data object. You can then analyze the data in Tableau Next, and use your audit trail for compliance and governance purposes.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Tableau Next Auditing contains pilot or beta services that are subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of these pilot or beta services is at the Customer's sole discretion.

**How:** To enable auditing, in Tableau Next, go to **Administration > Settings > General**, and turn on **Tableau Next Auditing (Beta)**.

To make the data available in Tableau Next, connect the AnalyticsUserActivityEvent object to Data 360 and map it to data layer objects. Then in Tableau Next, you can create a semantic model, plus metrics, visualizations, and dashboards, where you can view, filter, and query the audit data for investigations, analytics, compliance, and other requirements.

#### See Also

- [_Salesforce Help_: Enable Tableau Next Auditing (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_auditing.htm&language=en_US)
- [_Salesforce Help_: About Tableau Next Auditing (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_auditing_about.htm&language=en_US)