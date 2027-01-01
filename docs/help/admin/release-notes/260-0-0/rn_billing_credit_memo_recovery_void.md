---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8002edc2979f24efc52e79637529538794f4ede39c486c57578aedf88af3a81c
title: Maintain Tax Compliance with Credit Memo Voiding and Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_credit_memo_recovery_void.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_credit_memo_recovery_void.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac3710c353c4dee748cfab24361722570d1e180273c2a34735f10de214a27b8a
description: Improve financial accuracy by recovering credit memos that are in error or pending states. You can also void posted credit memos and automatically create debit memos for them.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Maintain Tax Compliance with Credit Memo Voiding and Recovery

Improve financial accuracy by recovering credit memos that are in error or pending states. You can also void posted credit memos and automatically create debit memos for them.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To recover and void credit memos, you need the Billing Admin, the Billing Operations User, or the Credit Memo Operations User permission set.

**How:** To recover credit memos, from the App Launcher, find and select **Credit Memos**. Open a credit memo in the pending or error state. Then click **Recover Credit Memo**. For credit memos with tax, the action creates a debit memo and voids the credit memo. For credit memos with no tax, the action simply cancels the credit memo.

To void a posted credit memo, open the credit memo record and click **Void Credit Memo**.

#### See Also

- [_Salesforce Help_: Void or Recover Credit Memos](https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos_void_recover.htm&language=en_US)