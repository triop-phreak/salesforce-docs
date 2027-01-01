---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a17d6b2354313e8670c55b01107759ec47d7a49eba191c86218bac010f521b16
title: Order Prioritization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_prioritization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_prioritization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89d90fec51419e3ef1288cb5350a459176a238810cacd5079ab9cd21284afacf
description: Dynamic Revenue Orchestrator (DRO) processes the submitted orders based on their priority levels—High, Default, or Bulk.
products:
  - Revenue Cloud
release: "264"
---
# Order Prioritization

Dynamic Revenue Orchestrator (DRO) processes the submitted orders based on their priority levels—High, Default, or Bulk.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

High-priority orders give you the option to bypass the regular queue of default order processing, so you can expedite a few orders and don't have to wait in line with the standard, day-to-day orders. This option is particularly useful for urgent requests, where timely processing is crucial. Default orders are the routine orders that are processed in the order they're received, following the standard procedures and timelines. The bulk priority setting is suitable for cases where orders are submitted in large batches and their fulfillment isn't time-sensitive. To submit orders to DRO for fulfillment, use the [Submit Sales Transaction](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_submit_sales_transaction.htm) invocable action. Select the desired order processing priority by using the fulfillmentPriority parameter in the invocable action.

## High-Priority Order Limit and Management

The limit value for high-priority orders, set by the DroHighPriorityTxnLimit org value, determines the maximum number of high-priority orders that can be submitted within an hour. After the limit is reached, you can process any additional orders with the default priority level or reject them. Use the priorityLimitAction parameter in the Submit Sales Transaction invocable action to specify which action to take. See [Dynamic Revenue Orchestrator Limits](https://help.salesforce.com/s/articleView?id=ind.dro_dynamic_revenue_orchestrator_limits.htm&release=264.0.0&type=5 "Order fulfillment processes are governed by limits on order submission, order line items, fulfillment order line items, and workspace usage. These limits differ for asynchronous and synchronous intake, and Dynamic Revenue Orchestrator responds in specific ways when the limits are exceeded.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

In the health insurance industry, high-priority orders, such as emergency approvals for critical procedures, for example, surgeries or transplants, are processed immediately to make sure that patients receive the necessary medical care without delay. Default orders, which include individual policy issuance, are handled within a standard timeframe for single policy purchases by individuals. Bulk claims processing involves the settlement of claims from healthcare providers or hospital chains, and these claims are typically processed in batches.