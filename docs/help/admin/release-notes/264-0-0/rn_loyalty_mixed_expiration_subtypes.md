---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc3048fe4de5c44aea10619c4061121abad1eddd7b96ac6a443fd0f205d33e4d
title: Use Mixed Expiration Models for Subtypes of Activity-Based Currencies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_mixed_expiration_subtypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_mixed_expiration_subtypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3c87534b132ab42e109899052ab8ce055afe9b1e279f9e23b6ce493cb89dc7a
description: Improve liability management by creating currencies with the Activity With Mixed Subcurrencies expiration model. The parent currency uses activity-based expiration while subtypes can use fixed or activity-based expiration. Previously, all subtypes inherited the expiration model of the parent currency. You can also configure traceability on these currencies to link redemption transactions to source accrual transactions.
products:
  - Cross Cloud
release: "264"
---
# Use Mixed Expiration Models for Subtypes of Activity-Based Currencies

Improve liability management by creating currencies with the Activity With Mixed Subcurrencies expiration model. The parent currency uses activity-based expiration while subtypes can use fixed or activity-based expiration. Previously, all subtypes inherited the expiration model of the parent currency. You can also configure traceability on these currencies to link redemption transactions to source accrual transactions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management - Growth or Loyalty Management - Advanced.

**Why:** For example, you want reward points that don't expire as long as members stay active, but you want promotional and partner points to expire within a specific time frame. Then, here's how to set up the currencies:

- Create a parent currency, Member Points, with the Activity with Mixed Subcurrencies expiration model.
- Create a subtype, Reward Points, that inherits the activity-based expiration from the parent.
- Create two subtypes, Promotion Points and Partner Points, with fixed-duration expiration.

This setup gives members long-term value from their reward points while encouraging timely redemption of promotional and partner points.

#### See Also

- [_Salesforce Help:_ Activity-Based Currencies with Mixed-Expiration Subcurrencies](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_activity_mixed_expiration_subcurrencies.htm&language=en_US)