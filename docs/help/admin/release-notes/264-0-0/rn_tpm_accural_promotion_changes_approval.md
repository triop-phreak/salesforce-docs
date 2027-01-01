---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ca5c3df6a6e8d6e800e49dc5eb5f05e82497b36abaf261251a6f86ca12f3ad8
title: Apply Promotion Changes to Accruals Only After Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_accural_promotion_changes_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_accural_promotion_changes_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75cd6db25b3ec82e721564e0b32f56ac36f3b50792706dda85d5598293fd34d8
description: Prevent unapproved promotion changes from prematurely affecting financial accruals. You can now specify the promotion phases where changes to rates, dates, or products require approval before updating accruals. During review phases, planners can see saved edits in planning views while accruals continue using the last approved rule values. After the promotion returns to an active accrual phase, the next cycle applies the approved changes. If an approver rejects the changes, restore the original values before moving the promotion back to an accrual-eligible phase so that accruals continue using the last approved rule.
products:
  - Cross Cloud
release: "264"
---
# Apply Promotion Changes to Accruals Only After Approval

Prevent unapproved promotion changes from prematurely affecting financial accruals. You can now specify the promotion phases where changes to rates, dates, or products require approval before updating accruals. During review phases, planners can see saved edits in planning views while accruals continue using the last approved rule values. After the promotion returns to an active accrual phase, the next cycle applies the approved changes. If an approver rejects the changes, restore the original values before moving the promotion back to an accrual-eligible phase so that accruals continue using the last approved rule.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Consumer Goods Cloud Trade Promotion Management.

**How:** On the promotion template, in **Accrual Settings**, select the review phases in **Accrual Review Phases**. To keep the existing accrual behavior, leave **Accrual Review Phases** empty. Before using review phases, activate the **Review Status** on the Tactic object and add it to applicable tactic record types.

#### See Also

- [Update Tactic Status Picklist](https://help.salesforce.com/s/articleView?id=ind.tpm_update_tactic_status_picklist.htm&type=5&language=en_US)
- [Accrual Review Phases for Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_review_phases_promotion.htm&type=5&language=en_US)