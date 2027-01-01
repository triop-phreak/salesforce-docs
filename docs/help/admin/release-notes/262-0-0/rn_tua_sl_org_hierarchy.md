---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ccadc55033a1ac6369464cd275d5ff08c2f3d40c9193098dca7b40486994f0e
title: Manage Organizational Hierarchies in Tableau Semantics (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_sl_org_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_sl_org_hierarchy.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7f3e03d54bffe977b786ff5f6dba1e4f1fce1cdb355e9af85f41223cfe66e5c
description: Answer hierarchy-based analytics questions like "What's my team's revenue?" by adding Role or Manager hierarchies to your semantic models. With one semantic model definition, your org can use organizational hierarchy capabilities across metrics, dashboards, and visualizations including My Team filtering, drill-down navigation, and data roll-up.
products:
  - Cross Cloud
release: "262"
---
# Manage Organizational Hierarchies in Tableau Semantics (Beta)

Answer hierarchy-based analytics questions like "What's my team's revenue?" by adding Role or Manager hierarchies to your semantic models. With one semantic model definition, your org can use organizational hierarchy capabilities across metrics, dashboards, and visualizations including My Team filtering, drill-down navigation, and data roll-up.

**Where:** This change applies to Data 360 in Enterprise and Unlimited editions where Tableau Semantics is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**When:** This change is available starting in August 2026.

**Why:** In sales and business operations, everyone needs to see data through their organizational lens: a sales rep wants personal numbers, a manager wants team performance, and an executive wants company-wide rollups. Previously, answering "What's my team's revenue?" required manual aggregation or separate metric definitions for each organizational level. With organizational hierarchies, users can filter a single metric definition by team or role.

**How:** Before you add a hierarchy, enable this feature and ingest at least one hierarchy (Role or Manager) into Data 360. To use it, enable Org Hierarchies in any of these locations:

- **Data Cloud Setup** > **Feature Manager**
- **Data Cloud Setup** > **Tableau Next Features**
- Tableau Next workspace settings

Open a semantic model in Tableau Semantics and add an organizational hierarchy by clicking **New > Organizational Hierarchy**. Choose Role or Manager hierarchy from your Salesforce org. Tableau Semantics auto-generates hierarchy fields (**User Hierarchy**, **Role Hierarchy**, and **Level**) and makes them available as filter dimensions in metrics. Your users can then apply **My Team** filters to scope metrics by team.

#### See Also

- [_Salesforce Help_: Organizational Hierarchies in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_overview.htm&language=en_US)