---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c10a1887c87c442610100bebfb0fcc413ede2777b59ed3f120d3d1e62797ff4e
title: Reduce Event Consumption with Smarter Transaction Journal Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_smarter_transaction_journal_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_smarter_transaction_journal_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8002e941c036755cd15b52cb3fa400bcb07028af6c0a2ed071bdaf78244b216b
description: When you turn on Transaction Journal Optimization, Run Program Process actions create transaction journals only when a subprocess performs a qualifying action or creates a transaction journal. Previously, eligible processes created a transaction journal on every run, even when no qualifying action occurred. The Transaction Journal Optimization setting was previously called Transaction Journal Creation for Reward or Write Activities Only.
products:
  - Cross Cloud
release: "264"
---
# Reduce Event Consumption with Smarter Transaction Journal Creation

When you turn on Transaction Journal Optimization, Run Program Process actions create transaction journals only when a subprocess performs a qualifying action or creates a transaction journal. Previously, eligible processes created a transaction journal on every run, even when no qualifying action occurred. The Transaction Journal Optimization setting was previously called Transaction Journal Creation for Reward or Write Activities Only.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**Why:** Each eligible process or subprocess creates a transaction journal only when it performs at least one qualifying action or when its child creates one.

Eligible process types:

- Transaction Journal
- Credit Points to Members
- Debit Points from Members

Qualifying actions:

- Credit or debit points
- Issue or redeem vouchers
- Assign badge
- Issue game rewards
- Change member tier
- Update member attribute values. Loyalty Management tracks member attribute values by using engagement attributes or promotion party usage records.
- Create, update, or delete records
- Send email
- Run flow. A Run Flow action always creates a transaction journal, even if the flow doesn't perform a qualifying action.
- Run Program Process, when a subprocess that it calls creates a transaction journal.

**How:** In Setup, find and select **Loyalty Management Settings**. Turn on **Transaction Journal Optimization**.

#### See Also

- [_Salesforce Help:_ Reduce Event Consumption with Efficient Transaction Journal Creation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transaction_journal_creation.htm&language=en_US)