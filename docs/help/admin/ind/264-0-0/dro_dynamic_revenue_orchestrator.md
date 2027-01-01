---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98747a6e6da53d7898df4994281eca2632787e738fd0cf5b53f9d90422db6c36
title: Order Orchestration in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fca7c422b651cc954745c12ae5611d7227d158259c2339aa78d38a909f8991e
description: Dynamic Revenue Orchestrator (DRO) breaks down a single commercial order into multiple, manageable fulfillment steps. You can execute a tailored fulfillment plan for each product or service.
products:
  - Revenue Cloud
release: "264"
---
# Order Orchestration in Revenue Cloud

Dynamic Revenue Orchestrator (DRO) breaks down a single commercial order into multiple, manageable fulfillment steps. You can execute a tailored fulfillment plan for each product or service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Learn the fundamentals in [Dynamic Revenue Orchestrator Foundations](https://trailhead.salesforce.com/content/learn/modules/dynamic-revenue-orchestrator-foundations).

Dynamic Revenue Orchestrator breaks down a customer's commercial order into the individual technical products, services, and tasks that are needed to fulfill it. The decomposition process bridges the gap between how a product is sold by sales reps and how it is actually delivered and managed by your order fulfillment team.

After order items are decomposed into fulfillment line items, an orchestration fulfillment plan tracks the stages and tasks required to fulfill the order to completion. A fulfillment plan can contain prioritization rules, SLAs, external callouts, automated tasks, manual tasks, and order fallout contingencies.

![Diagram showing an overview of the orchestration process from Order, Decomposition, and Fulfillment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_orchestration_overview_diagram.png)

Here's a high-level summary of the steps required to build your DRO solution.

- Create your technical product catalog.
- Define how products decompose using decomposition rules, field mapping, and execution rules.
- Create fulfillment plans using a visual plan editor in the fulfillment workspace.
- Define fulfillment steps and product fulfillment scenarios for each of your fulfillment plans.
- Define rules for handling SLA jeopardy and order fallout.
- Monitor orchestration in real time using the fulfillment orchestration dashboard.

To migrate product fulfillment decomposition rules, fulfillment scenarios, fulfillment step definitions, and fulfillment task assignment rules between Salesforce orgs, use Data API. For high-volume data transfers, use Bulk API to move these records and their associated condition data.

## Dynamic Revenue Orchestrator Integrations

You can use DRO to orchestrate Industries Configure, Price, Quote (CPQ) orders. Because DRO is preintegrated with Industries CPQ, you can use DRO without migrating commercial product data out of Enterprise Price Catalog (EPC). See [Salesforce Release Note: Integrate DRO with Industries CPQ](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_integrate_dro_with_industries_cpq_for_advanced_order_management.htm&language=en_US).

You can fulfill a single order in Salesforce Commerce Cloud across both DRO and Order Management in one coordinated process. Order Management typically fulfills physical goods, while DRO fulfills digital and service items. When an order contains items handled by both systems and Order Management is enabled, Order Management converts the order into an order summary and submits it to Dynamic Revenue Orchestrator through the Submit API. Dynamic Revenue Orchestrator now supports order summaries in both the Submit API and orchestration, so each item is routed to the right system and these actions stay coordinated across the order lifecycle:

- Validated cancellation: Cancel an item only when it's still allowed, based on the fulfillment progress of related items. For example, cancel the install only before the technician is dispatched.
- Mid-flight adjustments: Keep quantities aligned across systems when an order is updated in flight. If only 5 of 10 locks ship, the install count drops to 5.
- Global order termination: Cancel an entire order and stop all related fulfillment activity together, halting both the lock shipment and the scheduled install.
- Linked exchange: Coordinate replacements across systems without duplicate charges, such as a no-charge reinstall when a lock is defective.

See [Dynamic Revenue Orchestration with Order Management](https://help.salesforce.com/s/articleView?language=en_US&id=commerce.om_dro_order_management.htm)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Dynamic Revenue Orchestrator processes one in-flight cancellation or amendment request from Order Management per order. It rejects any later change requests.