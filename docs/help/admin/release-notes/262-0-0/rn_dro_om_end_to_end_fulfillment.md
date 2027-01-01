---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28f09b6e6a4ecbdd45dc5aa3fcf74736a2c92f80c37532d0ca1a28bc7ebe85f2
title: Orchestrate End-to-End Fulfillment Across Dynamic Revenue Orchestrator and Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dro_om_end_to_end_fulfillment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_om_end_to_end_fulfillment.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c99f2d57da4ebb23e44186b595946fe71b809113fda14641e8e713fc3ee69c48
description: Now you can fulfill orders that span both Dynamic Revenue Orchestrator and Order Management in one coordinated process. Order Management typically fulfills physical goods, while Dynamic Revenue Orchestrator fulfills digital and service items. For example, when a customer orders a smart lock with professional installation, Order Management ships the lock while Dynamic Revenue Orchestrator schedules the install. Each system fulfills its own items and stays in sync throughout the order lifecycle, so you get a single, consistent experience across fulfillment, changes, and cancellations.
products:
  - Cross Cloud
release: "262"
---
# Orchestrate End-to-End Fulfillment Across Dynamic Revenue Orchestrator and Order Management

Now you can fulfill orders that span both Dynamic Revenue Orchestrator and Order Management in one coordinated process. Order Management typically fulfills physical goods, while Dynamic Revenue Orchestrator fulfills digital and service items. For example, when a customer orders a smart lock with professional installation, Order Management ships the lock while Dynamic Revenue Orchestrator schedules the install. Each system fulfills its own items and stays in sync throughout the order lifecycle, so you get a single, consistent experience across fulfillment, changes, and cancellations.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** When an order contains items handled by both systems and Order Management is enabled, Order Management converts the order into an order summary and submits it to Dynamic Revenue Orchestrator through the Submit API. Dynamic Revenue Orchestrator now supports order summaries in both the Submit API and orchestration, so each item is routed to the right system and the actions stay coordinated across the order lifecycle.

#### See Also

- [_Salesforce Help_: Dynamic Revenue Orchestration with Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_dro_order_management.htm&language=en_US)