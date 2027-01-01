---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 883fa16ea296ec46f1e8a84fa82ab07869fd75d478923b45865d9736f59e1f2c
title: Run Queries Faster with Materialized Tables (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics_materialized_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_materialized_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3e4ea80ead7c44ac115c85c329ea083e53e92262c81eff371886cb796ce3716
description: Store a pre-aggregated, pre-joined, or pre-filtered semantic table in Data 360 so queries scan a smaller dataset and return faster. You build the table in the semantic model from data model objects or data lake objects, and you refresh it on a schedule or when you select Rerun. Dashboards, metrics, and agents query that table. Previously, Tableau Semantics ran each query live against the source data.
products:
  - Cross Cloud
release: "264"
---
# Run Queries Faster with Materialized Tables (Beta)

Store a pre-aggregated, pre-joined, or pre-filtered semantic table in Data 360 so queries scan a smaller dataset and return faster. You build the table in the semantic model from data model objects or data lake objects, and you refresh it on a schedule or when you select Rerun. Dashboards, metrics, and agents query that table. Previously, Tableau Semantics ran each query live against the source data.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Data 360 and Tableau Next.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Materialized Tables in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** In the semantic model, from the **New** menu, select **Materialized Table**. Set up the table and select **Scheduled** or **Manual** refreshes. Select **Run and Create**, and then save the model. The table appears on the canvas. You can open the table to view the status and the preview, or select **Rerun** to refresh the saved rows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Users who can access the semantic model see the refreshed rows when object-level security, field-level security, and row-level security on the materialized table allow it. Object-level security and field-level security on the source objects propagate to the materialized table. Row-level security on the source objects isn’t applied automatically. When you create the table, set the security policies so they match the new data structure.

#### See Also

- [_Salesforce Help_: Materialized Tables in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_materialized_tables_overview.htm&language=en_US)