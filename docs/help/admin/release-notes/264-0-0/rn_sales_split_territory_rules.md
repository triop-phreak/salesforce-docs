---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbf3baa1da92aff23be2c13f0f369ca1bc85f22dc261ad7226e231b5f866341b
title: Publish Split Territories with the Rules You Choose
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_split_territory_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_split_territory_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45d0bd0d500bf1d967e2955f60c8e9961d7e7f7a1af5571c71efc6d81dea7679
description: When a geographic assignment rule is large enough to split into child territories, choose whether to publish non-boundary assignment rules on the parent territory or on each child territory. The Parent territory option remains the default and matches the previous behavior.
products:
  - Cross Cloud
release: "264"
---
# Publish Split Territories with the Rules You Choose

When a geographic assignment rule is large enough to split into child territories, choose whether to publish non-boundary assignment rules on the parent territory or on each child territory. The **Parent territory** option remains the default and matches the previous behavior.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. A Sales Planning add-on license is required.

**Why:** When you publish manual assignments to Sales Territories, Territory Planning leaves existing manual assignments in place.

**How:** From an alignment with geographic territories, select **Publish to Sales Territories** and specify the publish settings. If a territory is too large, select the option to split it into child territories. For the Publish non-boundary assignment rules on field, select **Parent territory** or **Child territories**.![publish territories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/publishsplitterritories.png)

**See Also:** [Publish Alignments to Sales Territories](https://help.salesforce.com/s/articleView?id=sales.territory_planning_alignments_publish_to_etm.htm&type=5&language=en_US)