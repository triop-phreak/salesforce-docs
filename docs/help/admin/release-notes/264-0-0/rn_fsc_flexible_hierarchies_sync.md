---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb4a983bfd8a58f2ca080beecea9d7fa6f40f6d69b2c3a7a3a6afeab43c6dcd0
title: Keep Flexible Hierarchies in Sync Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_flexible_hierarchies_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_flexible_hierarchies_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8a4ab8f2d4263a65a137c9b40e81de6d5333c73f65e934d876935cb59d4d5c2
description: Automate the maintenance of rule-based flexible hierarchies by using scheduled flows. Because underlying business data changes frequently, rule-based hierarchies can fall out of sync with their defined rules. Instead of manually auditing and updating hierarchies, schedule the prebuilt flows to proactively identify out-of-sync hierarchies and re-run their rules to bring them back into alignment.
products:
  - Cross Cloud
release: "264"
---
# Keep Flexible Hierarchies in Sync Automatically

Automate the maintenance of rule-based flexible hierarchies by using scheduled flows. Because underlying business data changes frequently, rule-based hierarchies can fall out of sync with their defined rules. Instead of manually auditing and updating hierarchies, schedule the prebuilt flows to proactively identify out-of-sync hierarchies and re-run their rules to bring them back into alignment.

**Where:** This change applies to Lightning Experience in Unlimited and Agentforce editions with Agentforce Financial Services.

**Why:** Scheduled maintenance applies only the required changes to affected hierarchies, rather than rebuilding the entire structure when source data changes.

**How:** In Setup, go to **Flows**. Clone, schedule, and activate the **Check Flexible Hierarchy Sync Status** and **Re-Run Out-of-Sync Flexible Hierarchies** flows. The Check Flexible Hierarchy Sync Status flow identifies rule-based hierarchies that are out of sync. The Re-Run Out-of-Sync flexible hierarchies flow reruns the rules for those hierarchies and applies the required structural updates.