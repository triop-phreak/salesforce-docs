---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e1edfa79ee3658a73a2f9c1e3eb06cd621c8d08d24ba5b486d42277a52c75f0
title: Create Alignment-Based Quota Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_spm_quotaplanning.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spm_quotaplanning.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 135c2b3e34903b86cd63bfc9ce14e8078e5240f3e43013effe5ec3cde69a2e83
description: Streamline the planning process by creating quota plans directly from existing territory alignments. Planners can now view account-level details and metadata within the quota planning interface to inform target setting. Because the plans share data, updates to territory models flow into the quota plan, ensuring assignments and targets remain synchronized.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Create Alignment-Based Quota Plans

Streamline the planning process by creating quota plans directly from existing territory alignments. Planners can now view account-level details and metadata within the quota planning interface to inform target setting. Because the plans share data, updates to territory models flow into the quota plan, ensuring assignments and targets remain synchronized.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Professional, Enterprise, Unlimited, and Developer editions with Sales Planning in English only and with Web Services API enabled.

**Why:** Planning traditionally relies on assumptions that shift rapidly as deals close or account rosters change, which can force teams back into planning cycles. By linking quota plans to territory alignments, Sales Operations can maintain control over data updates while validating plans against the latest hierarchy and assignment structures. This integration provides visibility into account-specific metadata, such as historical revenue, helping to balance quotas fairly even when territory structures are complex or shifting.

**How:** Select a territory alignment when creating a new quota plan to import the area hierarchy and account data. The hierarchy remains read-only within the quota plan to preserve the territory structure, but you can view account details and allocate targets based on the imported areas. If the source territory changes, such as a deleted area, the system flags the mismatch and prompts you to accept changes to keep the plans aligned.