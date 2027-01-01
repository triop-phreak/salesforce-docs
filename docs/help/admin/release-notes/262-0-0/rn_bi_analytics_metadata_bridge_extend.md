---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29371fec940e0fc5bef65b115d470e2ff4571e663fc1b42310dc9c940d6b900
title: Extend an Existing Semantic Model with CRM Analytics Dashboards (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_analytics_metadata_bridge_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_analytics_metadata_bridge_extend.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 842b1bef9ed8a6528a2bf79ee5be69371f829f78b08def87dbb541f837d8e5b0
description: Use the CRM Analytics Metadata Bridge to add data from your CRM Analytics dashboards to an existing Customer 360 (C360) semantic model in Tableau Next, without changing the original model. The extend flow analyzes your most-used dashboards, compares them against a base semantic model, and generates a new semantic model that includes only the additional objects and fields you select.
products:
  - Cross Cloud
release: "262"
---
# Extend an Existing Semantic Model with CRM Analytics Dashboards (Beta)

Use the CRM Analytics Metadata Bridge to add data from your CRM Analytics dashboards to an existing Customer 360 (C360) semantic model in Tableau Next, without changing the original model. The extend flow analyzes your most-used dashboards, compares them against a base semantic model, and generates a new semantic model that includes only the additional objects and fields you select.

**Where:** This change applies to CRM Analytics in Lightning Experience. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**When:** This functionality is available on a rolling basis starting in July '26. For details about timing and eligibility, contact your Salesforce account executive.

**Who:** CRM Analytics Metadata Bridge is available to admin users with a Data 360 and a Tableau Next license.

**How:** From Setup, in the Quick Find box, enter **Metadata**, and then select **CRM Analytics Metadata Bridge**.

Click **Start Setup** and then walk through the guided flow to review data sources, map fields for new source objects, and generate the extended semantic model.

#### See Also

- [_Salesforce Help_: Extend an Existing Semantic Model with the CRM Analytics Metadata Bridge (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_extend_semantic_model.htm&language=en_US)