---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b90c292d724703a255ededf63705f1c02c4619c47bd3d3c0ba7dff8a21849f05
title: Generate Invoices Across Accounts for Owned and Billed Charges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing_generate_invoices_across_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_generate_invoices_across_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6afd1c9ce3b2443848efce3a4d714c25a30825c06b0c44206e97a33984bb3eec
description: At the account level, run Generate Invoices, Preview Invoices, and Invoice Scheduler for all billing schedule groups that list the account as a billing account in a billing arrangement. Billing includes both owned and billed groups by default. Accounts are invoiced for every billing schedule group they owe, including split invoices for charges owned by other accounts. This change eliminates manual reconciliation across split billing scenarios. Previously, account-level operations processed only billing schedule groups the account owned.
products:
  - Cross Cloud
release: "264"
---
# Generate Invoices Across Accounts for Owned and Billed Charges

At the account level, run Generate Invoices, Preview Invoices, and Invoice Scheduler for all billing schedule groups that list the account as a billing account in a billing arrangement. Billing includes both owned and billed groups by default. Accounts are invoiced for every billing schedule group they owe, including split invoices for charges owned by other accounts. This change eliminates manual reconciliation across split billing scenarios. Previously, account-level operations processed only billing schedule groups the account owned.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To generate and preview invoices for an account, you need the Billing Admin or the Billing Operations User permission set.

#### See Also

- [_Salesforce Help_: Generate Invoices for Accounts or Orders](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_generation_for_accounts_orders.htm&language=en_US)
- [_Salesforce Help_: Manage Billing Arrangements](https://help.salesforce.com/s/articleView?id=ind.billing_billing_arrangements.htm&language=en_US)