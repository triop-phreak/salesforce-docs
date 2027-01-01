---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7d688b05f63db959cf0ab122a2b93d07701cb99dc48ba380c63e50f432d463c
title: Guide Shoppers with a Context-Aware Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_shopper_agent_context_awareness.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_context_awareness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7685c6e3ff70d45d2c4a106bd248b21d8c2c4ddab0e4f8d549e3435ed9670b98
description: Give shoppers faster, more relevant answers by making the B2C Shopper Agent aware of the product or search results they're viewing. Keep conversations focused on what shoppers want so they can move from questions to purchase decisions with less effort.
products:
  - Cross Cloud
release: "264"
---
# Guide Shoppers with a Context-Aware Shopper Agent

Give shoppers faster, more relevant answers by making the B2C Shopper Agent aware of the product or search results they're viewing. Keep conversations focused on what shoppers want so they can move from questions to purchase decisions with less effort.

**Where:** This change applies to the B2C Shopper Agent in Storefront Reference Architecture (SFRA) storefronts for B2C Commerce.

**When:** This feature is available starting in November 2026.

**How:** In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Site Preferences** | **Site Custom Preferences**. Click **CommerceClient**. In the Commerce Client Configuration (JSON) field, set:

- `cc_cdnVersion` to `1.53.0` or later.
- `cc_capabilitiesVersion` to `66` or later.
- `cc_enablePageContext` to `true`.

![Configure the Commerce Client Configuration JSON settings in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_b2c_shopper_agent_context_awareness.png)

#### See Also

- [_Salesforce Help_: Context Awareness in the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_context_awareness.htm&language=en_US)
- [_Salesforce Help_: Enable Context Awareness in the B2C Shopper Agent for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_enable_context_awareness.htm&language=en_US)