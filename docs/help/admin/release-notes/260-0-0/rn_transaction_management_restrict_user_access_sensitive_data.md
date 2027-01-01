---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bcbae607b7dce5378d340cde55c5a3dd14800ff98820b27524d70eef4ab54f2
title: Restrict User Access to Sensitive Data When Pricing Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_transaction_management_restrict_user_access_sensitive_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_restrict_user_access_sensitive_data.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b774192334bda64a1135ee6686c3039a895e19c1f946ac31f4ec138381942689
description: Give your users the ability to price quotes and orders even when they don’t have access to underlying sensitive data required for pricing. Enhance security and limit the access to sensitive data, such as product costs.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Restrict User Access to Sensitive Data When Pricing Quotes and Orders

Give your users the ability to price quotes and orders even when they don’t have access to underlying sensitive data required for pricing. Enhance security and limit the access to sensitive data, such as product costs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** In Setup, find and select **Revenue Settings**. Turn on **Elevated Data Access for Pricing Quotes and Orders**. Then, set restrictive field and object permissions for users.

#### See Also

- [_Salesforce Help_: Enable Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&language=en_US)