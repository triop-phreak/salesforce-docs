---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd6fb10d5e8375fb8d00de7520a96251f5262de9a2fd729ed98d1517ed6f8ef2
title: Organize Credit Memos by Using Sequential Numbering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_apply_sequencing_credit_memo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_apply_sequencing_credit_memo.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b2d58ce0b446d2539cbc54aea3b5cc1f35bff4b28cba9209797240177d4d93f
description: Create traceable, consistent, and compliant credit memo records by assigning unique sequential numbers to posted credit memos. Manage bookkeeping and maintain legally compliant credit memo numbering.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Organize Credit Memos by Using Sequential Numbering

Create traceable, consistent, and compliant credit memo records by assigning unique sequential numbers to posted credit memos. Manage bookkeeping and maintain legally compliant credit memo numbering.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To create sequence policies, you need the Billing Admin permission set.

**How:** In Setup, find and select **Billing Settings**.

- To assign sequential numbers to Credit Memo records, configure Gapless Sequential Numbering for Billing.
- To assign a credit memo number to each posted credit memo, turn on Mandate Sequence Policy for Posted Credit Memos.

To create sequence policies, from the App Launcher, find and select **Sequence Policies**. Then, define sequence patterns and filter criteria based on your needs.

#### See Also

- [_Salesforce Help_: Configure Sequential Numbering for Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_sequential_numbering_for_invoices_configure.htm&language=en_US)