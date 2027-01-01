---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d78facf72232669b21319236dece20e7120cfad1dd33c1c8074363229168069
title: Analyze Stores and Manage Buyer Quotes and Orders in Claude with B2B Commerce Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comm_claude.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_claude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdd9dffd72927fed6cfd6795cdb21381cd376f165b808adaed1698f262ea26ae
description: Ask Claude to analyze store, product, inventory, and account performance, and to manage buyer quotes, carts, and orders, all in plain language. B2B Commerce skills in the Salesforce plugin for Claude help your sales reps work with live Commerce data without switching tools. Orders that reps place for buyers appear as Salesforce records right away.
products:
  - Cross Cloud
release: "264"
---
# Analyze Stores and Manage Buyer Quotes and Orders in Claude with B2B Commerce Skills

Ask Claude to analyze store, product, inventory, and account performance, and to manage buyer quotes, carts, and orders, all in plain language. B2B Commerce skills in the Salesforce plugin for Claude help your sales reps work with live Commerce data without switching tools. Orders that reps place for buyers appear as Salesforce records right away.

**Where:** This change applies to B2B Commerce in Salesforce in Claude in Enterprise edition. The store and account insights skills require Data 360 set up for Commerce. Insights currently support single-currency orgs only.

**Who:** Skills that create or update records follow the same Commerce pricing, promotion, and entitlement rules that apply in Salesforce.

**Why:** The B2B Commerce skills cover store analysis and buyer transactions. Insights skills report on store revenue, product sales, inventory and returns, and account health, and a promotions skill suggests and creates promotions based on store performance. Quote and order skills help reps review and approve buyer quotes, find products, build carts, check out, and reorder on behalf of buyers.

**How:** Turn on Salesforce in Claude in Salesforce Go and register Claude as an agent in the Headless Toolkit App. Add the Salesforce plugin from the Claude Plugin Directory.

After setup, users ask Claude for what they need in plain language, and Claude picks the matching skill. For example, a rep can ask, "Which accounts from the US Store are at risk?" or "Check out Acme's cart with standard shipping and PO 4500123."

#### See Also

- [_Salesforce Help:_ Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&type=5&language=en_US)
- [_Salesforce Help:_ Skills Reference for Salesforce in Claude: B2B Commerce](https://help.salesforce.com/s/articleView?id=platform.claude_b2b_commerce_skills_ref.htm&type=5&language=en_US)