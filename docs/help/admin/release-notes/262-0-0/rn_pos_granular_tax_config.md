---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61a6190d9afb93718d1c687bfeeaab13c1b55d86fe8cd8f13606c6ee52be5f04
title: Scale Global Operations with Granular Tax Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_granular_tax_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_granular_tax_config.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99675233227fb6c08c6570f58b49cb161de217fc2c07a759e559ced6d7562bad
description: Manage multiple tax accounts across a large organization by configuring reference codes at the store level. This update enables stores in different regions or under different brands to perform tax calculations that use separate profiles. By specifying a store record field for these codes, you gain localized control over tax auditing while maintaining a global fallback for simplified administration.
products:
  - Cross Cloud
release: "262"
---
# Scale Global Operations with Granular Tax Configuration

Manage multiple tax accounts across a large organization by configuring reference codes at the store level. This update enables stores in different regions or under different brands to perform tax calculations that use separate profiles. By specifying a store record field for these codes, you gain localized control over tax auditing while maintaining a global fallback for simplified administration.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Integrations | Tax Engine Configuration**. Edit a configuration and configure the **Store Tax Field Name**.

![Tax Engine Configuration Screen in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_pos_taxEngineStorefield.png)

#### See Also

- [_Salesforce Help:_ Integrate Tax Engines (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_overview.htm&language=en_US)