---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0014422efb5ba080414323be1752a4025318e2ecfcd0153a4eceba81e578d918
title: Business Processes for Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_business_processes_for_enterprise_salesmanagement_55139.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a7912382db66ee998fb668578f31d6c9d6692ded5643ec32ccdc7c33dca9a9
description: Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.
products:
  - Communications
release: "264"
---
# Business Processes for Enterprise Sales Management (Managed Package)

Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

**Enterprise Sales Management Business Processes**

The following diagram illustrates the Enterprise Sales Management workflow from initial opportunity through to proposal, quote, and order submission.

![ESM Business Processes Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/enterprise_sales_help_center_diagrams___business_processes_overview__1_.png)

1. Create a sales opportunity. Negotiate with customers, review prices, and apply discounts and pricing overrides.
2. Use templates to prepare proposal documents for customers, which can include marketing material. (This requires Contract Lifecycle Management.)
3. Create a quote along with quote line items, finalize, and move to the order stage.
4. Create a primary order and sub-orders with all the offers configured for each member. A service account is created for each member of the order or for each member of the group, if the order is for a group. A service account is created if it doesn't already exist. If the quote is created without any service members, then no service account is created.
5. Submit the sub-orders using either Industries CPQ or Industries Order Management. The appropriate processes are used for decomposing and orchestrating an order, creating assets, and associating assets to a contract.

## Explore the Enterprise Sales Management Workflow in Detail

- **[Quote Negotiation for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5)**  
    You can prepare an enterprise quote and use it to negotiate with customers.
- **[Proposal Development for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5)**  
    You can generate proposal documents based on an enterprise quote's offer configuration, pricing, and the account's discount scheme and contract term.
- **[Order Creation for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5)**  
    Order creation transforms an enterprise quote to a primary order with sub-orders in a structure that is based on your offer configurations. Then, the order submission process passes those orders and sub-orders to the order manager for decomposition and orchestration.
- **[Order Submission for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5)**  
    When you submit an order created by Enterprise Sales Management the corresponding sub-orders are passed to the order management process for decomposition and orchestration. Enterprise Sales Management product models specify order decomposition and orchestration associated with specific offers.

## Quote Negotiation for Enterprise Sales Management

You can prepare an enterprise quote and use it to negotiate with customers.

While negotiating contract terms and prices with your customers, sales teams will typically perform the following iterative steps:

1. Create an opportunity for the customer account.
2. Create an enterprise quote.
3. (Optional) Upload a list of locations or subscribers.
4. (Optional) Create groups. You can upload quote members, create groups, and edit quote members at any point before submitting the order.
5. Select and configure offers.
6. (Optional) Apply offers to groups, individual quote members, or quote line items that are not associated with any groups or members.

The sequence indicated here can vary. For example, you could select and configure offers even before you upload locations or subscribers.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)

Tip

You can optionally negotiate a frame agreement with a customer and use Vlocity Pricing Console to adjust a contract-based discount, which is used as the basis for multiple orders over time. You can adjust the duration of the frame agreement, the date range when it is effective, the negotiated discount, the price list that it applies to, and add any context rules.

**Quote Negotiation Process**

![A diagram of the quote negotiation process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b_quote_negotiation_business_process.png)

Continue to [Proposal Development for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5 "Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.").

## Proposal Development for Enterprise Sales Management

You can generate proposal documents based on an enterprise quote's offer configuration, pricing, and the account's discount scheme and contract term.

Once you create your enterprise quote and complete the [Quote NegotiationQuote Negotiation for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5 "Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.") business process, use Contract Lifecycle Management ([CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_contract_lifecycle_management_351212.htm&type=5&language=en_US)) templates to automatically generate proposal documents. Proposals can include marketing material specific to the quote.

Each proposal record can have its own lifecycle if you need to iterate through the negotiation, proposal, contract, approval, and signature steps.

1. Apply discounts and any pricing overrides in each offer configuration of the enterprise quote.
2. Create a proposal from the enterprise quote and configure its options.
3. Generate proposal documents and send them to the customer for review.
4. Obtain pricing approvals or apply any needed changes to the enterprise quote and its offer configuration until approved.

**Proposal Development Business Process**

![A diagram of the Proposal Development process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/b2b__proposal__business__process.png)

Continue to [Order Creation for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5 "Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.").

## Order Creation for Enterprise Sales Management

Order creation transforms an enterprise quote to a primary order with sub-orders in a structure that is based on your offer configurations. Then, the order submission process passes those orders and sub-orders to the order manager for decomposition and orchestration.

When your enterprise quote satisfies the order fulfillment requirements, including technical product, billing, and shipping requirements, you can create your order.

1. Adjust quote line items to satisfy any detailed order fulfillment requirements. This is sometimes done by a separate fulfillment team.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    Enterprise Sales Management allows you to continue to select and configure offers and apply discounts and pricing overrides. If you make any changes that do not conform with the signed contracts, return to [Quote Negotiation for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5 "Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.").
2. Create the order.

When you click **Create Final Orders**, the primary order is created along with the required sub-orders for each quote member. If the enterprise quote includes offer configurations that are not associated with any groups or quote members, one sub-order is created and assigned to the business account.

**Order Creation Business Process**

![Order Creating Business Process diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/enterprise_sales_help_center_diagrams___order_submission.png)

Continue to [Order Submission for Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_business_processes_for_enterprise_salesmanagement_55139.htm&release=264.0.0&type=5 "Enterprise Sales Management supports business processes that a telecommunications sales team uses to acquire new customers, present available offers, and configure offers.").

## Order Submission for Enterprise Sales Management

When you submit an order created by Enterprise Sales Management the corresponding sub-orders are passed to the order management process for decomposition and orchestration. Enterprise Sales Management product models specify order decomposition and orchestration associated with specific offers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

This solution uses CPQ and Order Management Standard and includes decomposition and orchestration plans, including product assetization. You must add the order management configuration and flows specific to your business processes.

When you click **Submit Orders**:

1. Sub-orders are submitted to the specified order manager, either CPQ or Industries Order Management and the corresponding assets are created.
2. Service accounts are created for each quote member if they don't already exist and a service account is associated with the each sub-order.
3. The primary order provides aggregate visibility into the collection of individual sub-orders.

**Order Management Business Process**

![A diagram of the high-level Order Management business process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/enterprise_sales_help_center_diagrams___om__1_.png)

Enterprise quotes support flexible offer configurations that can be linked to individual quote members (locations or subscribers) or groups of quote members. You can also configure offers that are not linked to any groups or individual members. Depending on your enterprise quote's offer configuration, Enterprise Sales Management creates a primary order with one or more of the following sub-order scenarios:

**Offer Configurations with Individual Quote Members**

![An image of how each quote members' offer configurations result in separate sub-orders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/enterprise_sales_help_center_diagrams___quote_members_to_sub_orders.png)

**Offer Configurations with Groups**

![An image of how each quote group's offer configurations result in separate sub-orders for each quote member](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/enterprise_sales_help_center_diagrams___quote_groups_to_sub_orders.png)

**Offer Configurations without Any Groups or Members**

![An image of how offer configurations that are not linked to quote members result in separate sub-orders with a maximum of 20 root line items each](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/enterprise_sales_help_center_diagrams___quote_without_members.png)