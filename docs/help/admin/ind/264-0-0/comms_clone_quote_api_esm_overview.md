---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27e48878de160b6a93333b0d0ff159540495f764dcb7d99a549d9aefe6f30985
title: Configure the Deep Clone API in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_clone_quote_api_esm_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_clone_quote_api_esm_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5c03d172c7e957f67f541913031c2242c46c19645a38a1efeb2187fcab0280a
description: Accelerate multi-site enterprise sales by using the Deep Clone API to duplicate complex quotes and orders. In one single operation, you can replicate line items, Quote Members, discounts, price adjustments, promotions, and custom objects. This feature enables sales representatives to efficiently mirror large-scale orders across hundreds of locations, removing the need for manual data entry.
products:
  - Communications
release: "264"
---
# Configure the Deep Clone API in Enterprise Sales Management (Managed Package)

Accelerate multi-site enterprise sales by using the Deep Clone API to duplicate complex quotes and orders. In one single operation, you can replicate line items, Quote Members, discounts, price adjustments, promotions, and custom objects. This feature enables sales representatives to efficiently mirror large-scale orders across hundreds of locations, removing the need for manual data entry.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

You can access the Deep Clone API through multiple interfaces:

- Invocable Apex Action: Available to all Communications, Media, and Energy & Utilities (CME) managed package customers. Use this for Agentforce topics and Flows to build custom cloning experiences.
- Integration Procedure (IP): Available to all managed package customers for flexible configuration and orchestration of cloning workflows.

## Supported Clone Operations

Use the Deep Clone API to replicate these record types:

- Multi-Site Quotes: Clone complex enterprise quotes with multiple service locations, members, and quote groups
- Simple Quotes: Duplicate standard quotes with product configurations and pricing
- Orders (Draft Status)**:** Clone orders that are in Draft status to accelerate reorders or similar fulfillment scenarios

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Ensure the orders to clone are in Draft status. While cloning an order, use targetFieldUpdates to specify "Status": "Draft" in your clone request.

## How Cloning Works

The Deep Clone API supports two primary modes of execution defined by the executionMode parameter:

- Asynchronous (async)**:** The default mode. Use this for internal Apex batch processing to handle large quotes or orders without hitting governor limits.
- Synchronous (sync)**:** Use this for smaller quotes with fewer related objects that fall within standard Apex processing limits.

The cloning mechanism helps you:

- Duplicate a master record and its child records in a single operation.
- Clone into new or existing records while updating specific fields like record names during the process.
- Process related objects such as Quote Groups, Members, and Line Items in a sequential, sorted order to ensure correct linking.
- Build custom cloning experiences within Flows using the Invocable Apex Action.
- Trigger pricing and validation rules immediately after cloning to ensure data accuracy.

![Multi-Site Quote for Enterprise Retail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_example.png)

Multi-Site Quote for Enterprise Retail USE CASES

A telecom company renewing contracts for 250 retail locations can create one master quote with all service line items, bulk discounts, and quote members, then use the Clone API to replicate it across all locations in minutes. This eliminates hours of manual data entry for all 250 locations and ensures pricing consistency across the enterprise. Sales reps only need to update location-specific details like site addresses and local manager names.

A sales rep needs to create multiple quotes with the same product bundle for different customers during a seasonal promotion. Using the Clone API in sync mode, they can duplicate the template quote and update customer-specific fields like Name and Account using targetFieldUpdates, ensuring consistent pricing across all customer quotes.

A business customer places the same order quarterly. Instead of re-creating the order from scratch, the sales rep clones the previous Draft order, updates the order date and quantity adjustments, then submits it for fulfillment—saving time and reducing configuration errors.

- **[Implement Deep Cloning by Using Invocable Action](https://help.salesforce.com/s/articleView?id=ind.comms_implement_quote_cloning_invocable_action.htm&release=264.0.0&type=5)**  
    Use invocable actions to implement deep cloning of quotes and orders. The clone record invocable Apex class contains the core logic. Large JSON inputs in cloning configurations can exceed Agentforce character limits. Therefore, use this recommended implementation path.
- **[Set Up Deep Clone API Configuration](https://help.salesforce.com/s/articleView?id=ind.comms_configure_enterprise_quote_clone_api.htm&release=264.0.0&type=5)**  
    Configure and implement the fully invocable Clone API to support programmatic automation for enterprise quotes and enterprise orders.