---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61acdc74bcece64b1fc79c2faf58f23793db2bf8540a8f8fa416592f6011ef2d
title: Close a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_close_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_close_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f962ff54268462c84361b9c2236f7338cde94117b7f679c21ce5e1f1fe9d6a6
description: Closing a promotion, manually or through a scheduled batch, finalizes accrual calculations, locks the promotion and its related records, and attaches a KPI Definitions snapshot to the record.
products:
  - Consumer Goods
release: "264"
---
# Close a Promotion

Closing a promotion, manually or through a scheduled batch, finalizes accrual calculations, locks the promotion and its related records, and attaches a KPI Definitions snapshot to the record.

You can close promotions either manually or automatically by scheduling a batch process.

When a promotion is closed, the system generates a KPI Definitions snapshot file and attaches the file to the promotion record.

A promotion can be closed only if you’ve selected Enable Accruals and Enable Promotion Closure in the Promotion Template. You can’t move a promotion directly from an accrual review phase to To Be Closed or Closed. To close the promotion, complete the review, restore the original values if the changes were rejected, return the promotion to a phase in Phases Eligible through a supported save, and then follow the standard close process. See [Configure Templates for Accruals](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_templates.htm&release=264.0.0&type=5 "Enable accruals in your promotion, tactic, and claim templates so that their associated promotions, tactics, and claims are eligible for accrual calculations.").

When you initiate a promotion closure, this is the sequence of the closure process.

1. The promotion phase is updated to **To Be Financially Closed**. The statuses of all associated tactics are also updated to **To Be Financially Closed**. The Close Date and Closed By fields are populated.
2. A promotion calculation is scheduled and executed to make sure that all KPI values are up to date before the promotion is finalized.
3. The promotion is calculated one last time in the Consumer Goods Processing Services to make sure that the latest writebacks are up to date.
4. If you’ve configured ClosureSnapshot usage for KPI Definitions in the Promotion Template, the system generates a snapshot file and attaches the file to the promotion record. See [Configure Promotion Template KPI Definitions](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_templates.htm&release=264.0.0&type=5 "Enable accruals in your promotion, tactic, and claim templates so that their associated promotions, tactics, and claims are eligible for accrual calculations.") for closure snapshots.
5. If KPI Map fields are configured, the final writeback-calculated values are written to the corresponding Salesforce fields.

After you close a promotion, you can’t undo the closure or update or delete the promotion. You can't create, update, or delete any related records of the promotion. These records are locked when a promotion is closed:

- Promotion
- Tactic
- Tactic Fund
- Payment Tactic
- Tactic Condition Creation Definition
- Promotion Attachment Link

Learn more about how promotions are closed in these topics:

- **[Automatically Closed Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_automatically_closed_promotion.htm&release=264.0.0&type=5)**  
    To automatically close promotions, schedule the Promotion Auto Close Batch process. This process runs for each sales organization and identifies promotions that are due for closure.
- **[Close Promotions Manually](https://help.salesforce.com/s/articleView?id=ind.tpm_manually_close_promotion.htm&release=264.0.0&type=5)**  
    Close a promotion using the Close Promotion button.