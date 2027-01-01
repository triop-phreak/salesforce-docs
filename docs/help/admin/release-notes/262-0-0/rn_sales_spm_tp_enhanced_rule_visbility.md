---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c06b586b877666fdb155ff1ec618f4070a479ecc07cbc02f67ad35654e4f25fa
title: Prevent Rule Conflicts with Enhanced Segment Rule Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_spm_tp_enhanced_rule_visbility.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spm_tp_enhanced_rule_visbility.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54514983b3a5470e03c7f55242edafc4b320e7000b12bff76e87992a1fc16c6a
description: Ensure accurate territory alignments by viewing segment criteria and inherited rules directly within the planning interface. This update surface parent segment rules and flags area-level assignment conflicts in the header, allowing you to resolve overlaps before they impact your data.
products:
  - Cross Cloud
release: "262"
---
# Prevent Rule Conflicts with Enhanced Segment Rule Visibility

Ensure accurate territory alignments by viewing segment criteria and inherited rules directly within the planning interface. This update surface parent segment rules and flags area-level assignment conflicts in the header, allowing you to resolve overlaps before they impact your data.

**How:** Prevent rule conflicts from the following areas.

- In Segmentation: Open the Manage Rules panel or the Records Card in Segment Details to view rules inherited from parent segments. ![Screenshot of segmentation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/rn_spm_segmentation.png)
- In Territory Planning: Segment rules are now visible when defining rules at the area level.![Screenshot of Segment Rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/rn_spm_showsegmentrules.png)
- From Conflict Alerts: If area-level assignment rules conflict, a persistent notification appears in the header. Click the notification to identify and resolve the specific overlap.![Screenshot of Conflict Log](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/rn_spm_conflictlog.png)