---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e022eb5598a7752a0f8253e6d256a3b40689b4a8028b2b111c97c620ded22ff
title: Create Calculated Insights with an Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_calculated_insights_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_calculated_insights_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a164c73009c396589699ad9dfb76a84e1ac097ccc0fc09b9547952374ff0f5cb
description: Describe calculated insight requirements in natural language to reduce manual SQL authoring. Review and refine the Data 360 SQL that Data 360 Calculated Insights Agent generates before you save.
products:
  - Cross Cloud
release: "264"
---
# Create Calculated Insights with an Agent (Beta)

Describe calculated insight requirements in natural language to reduce manual SQL authoring. Review and refine the Data 360 SQL that Data 360 Calculated Insights Agent generates before you save.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Data 360 Calculated Insights Agent is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Where:** This change applies to Lightning Experience in all editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5). It's not available in Government Cloud.

**When**: This feature is available starting December 2026.

**How:** In **Data Cloud Setup**, use **Feature Manager** to turn on the **Data 360 Calculated Insights Agent**. Then, from the Calculated Insights tab, create a calculated insight with SQL Insights Builder. From the agent selector, select **Data Cloud Calculated Insights Agent**, describe the calculated insight that you want to create, and review the generated SQL. Refine the SQL with the agent, or edit it directly. Before you activate the calculated insight, validate your results with **Data Lens**.

The agent is available only for calculated insights created with SQL Insights Builder. It doesn't support streaming or real-time insights.

#### See Also

- [_Salesforce Help_: Create a Calculated Insight with SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US)