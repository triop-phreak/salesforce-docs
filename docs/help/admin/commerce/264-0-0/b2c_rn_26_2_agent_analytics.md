---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 657bfa682713672d16a0f2e7b52033b9ac8c18c020014ee6f1a270ea4f4e0ef9
title: Track B2C Shopping Agent–Assisted Revenue for SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_26_2_agent_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_26_2_agent_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2509f27a7d3023d141b378e2e39eab7f78a0f32ef98fe5cb0c319366e4970c6
description: See the orders and revenue that are directly attributed to the B2C Shopping Agent on B2C Commerce Reports and Dashboards. Estimate the return on investment contributed by the agent, and make informed decisions on how to use agent capabilities. Shopping Agent data is available on the Home, Sales, Products, and Promotions tabs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Track B2C Shopping Agent–Assisted Revenue for SFRA Storefronts

See the orders and revenue that are directly attributed to the B2C Shopping Agent on B2C Commerce Reports and Dashboards. Estimate the return on investment contributed by the agent, and make informed decisions on how to use agent capabilities. Shopping Agent data is available on the Home, Sales, Products, and Promotions tabs.

**Where:** This change applies to SFRA storefronts for B2C Commerce.

**When:** This feature is available February 26, 2026.

**Who:** This change is available to customers with a B2C Commerce Cloud license and the Agentforce add-on.

**How:** To enable agent analytics, ensure that Messaging Session ID is included in the agent’s messaging session context variables. In the B2C Commerce Product Search Assistant topic, select the Search B2C product store action, and map the Messaging Session ID input to Routable ID. Finally, redeploy the Shopping Agent SFRA plug-in cartridge and the Lightning Web Component for Commerce Messaging.

![Shopping Agent filters for B2C reports and dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/26_2/rn_b2c_26_2_agent_analytics_dashboard.png)

#### See Also

- [_Salesforce Help_: Shopping Agent Setup for SFRA Storefronts](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_sfra_cartridge_container.htm&language=en_US)