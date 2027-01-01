---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f93c81ae355856d492f1bd10c2c59a76a0b37616c5fccf66144e2a82cd3949f
title: Measure Shopper Agent Analytics with Agentforce Commerce Client
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_shopper_agent_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_shopper_agent_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43eb83c7877e17bc4be51f1d699c0e304b7dcd11e430a29fca701017864f62b7
description: Understand how much conversion and revenue your B2C Shopper Agent drives across your Storefront Reference Architecture (SFRA) storefront. Track agent-influenced orders, the conversion rate, and average order value (AOV) in one place. Compare agent-influenced performance against your site-wide baselines to see how much impact the agent drives. Analytics data comes from the Agentforce Commerce Client, now delivered by the plugin_commerce_client cartridge, which replaces the retired plugin_shopper_agent cartridge.
products:
  - Cross Cloud
release: "264"
---
# Measure Shopper Agent Analytics with Agentforce Commerce Client

Understand how much conversion and revenue your B2C Shopper Agent drives across your Storefront Reference Architecture (SFRA) storefront. Track agent-influenced orders, the conversion rate, and average order value (AOV) in one place. Compare agent-influenced performance against your site-wide baselines to see how much impact the agent drives. Analytics data comes from the Agentforce Commerce Client, now delivered by the plugin\_commerce\_client cartridge, which replaces the retired plugin\_shopper\_agent cartridge.

**Where:** This change applies to SFRA storefronts for B2C Commerce.

**When:** This feature is available August 31, 2026.

**How:** To collect agent analytics, install or redeploy release v1.3.0 or later of the `plugin_commerce_client` cartridge from the Salesforce CommerceCloud repository. Then, to view your metrics in Business Manager, click App Launcher, and select **Reports & Dashboards**. Open the Filters panel, and under Agent Assistance, select whether agent-assisted and non-agent-assisted data appears in the dashboard.

![View agent-assisted and non-agent-assisted data in the dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_b2c_shopper_agent_analytics.png)

#### See Also

- [Salesforce CommerceCloud Repository](https://github.com/SalesforceCommerceCloud/)
- [_Salesforce Help_: Collect Shopper Agent Analytics for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_analytics.htm&language=en_US)
- [_B2C Commerce Developer Guide_: Agentforce Commerce Client Overview](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/agentforce-commerce-client-overview.html)