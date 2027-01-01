---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 064bc970167aaed2b918e59e753b94e7e09be1763105cd6265bc9c857b2d785e
title: Build Boost and Bury Rules Dynamically Based on Active Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_26_8_boostandbury_activedata.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_26_8_boostandbury_activedata.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94a8ff029fc23e5dbd8bc0fff1973f1d3ad6f2c4e7a3e8285ea88ea19c19ddcc
description: Build boost and bury rules with data metrics instead of relying on static product attributes to reflect current shopper behavior. You can now create rules dynamically based on performance metrics, including sales velocity, order count revenue, and impressions. You can only use system and custom
products:
  - Cross Cloud
release: "262"
---
# Build Boost and Bury Rules Dynamically Based on Active Attributes

Build boost and bury rules with data metrics instead of relying on static product attributes to reflect current shopper behavior. You can now create rules dynamically based on performance metrics, including sales velocity, order count revenue, and impressions. You can only use system and custom

**Where:** This change applies to B2C Commerce.

**When:** This feature is available August 2026.

**How:** In Business Manager, go to **Merchant Tools** | **Site** | **Products and Catalogs** | **Visual Merchandising**. When you create a boost or bury rule, you can include active data attributes in the target criteria.

To target active data attributes, turn on the Enable Active Data for Boost and Bury feature switch. That switch is available only when Enable Boost and Bury for Search is on. Salesforce enables active data support for realms in phases. If Enable Active Data for Boost and Bury isn’t visible in your realm, contact Salesforce Support to request that it’s enabled. For setup details, see [Prepare Attributes for Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&language=en_US) and [Create a Boost or Bury Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_create_boost_and_bury_rules.htm&language=en_US) in Salesforce Help.

#### See Also

- [_Salesforce Help_: Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&language=en_US)