---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6ea51817d7d91bbf37a7aacb1947df9607b17709d9d1db39d9478dd1a574d26
title: Design and Manage Your Media Plans (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_design_and_manage_your_media_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_design_and_manage_your_media_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4a816098f9d8d68e489cd90339d9517d91f374203a44b5bcfe9eea0297a08c5
description: Learn how to create and manage media plans in Advertising Sales Management. Media Plans help you organize your ad sales opportunities into quotes that then go into contracts and orders.
products:
  - Media
release: "264"
---
# Design and Manage Your Media Plans (Managed Package)

Learn how to create and manage media plans in Advertising Sales Management. Media Plans help you organize your ad sales opportunities into quotes that then go into contracts and orders.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

## Before You Begin

Before creating media plans, be sure that you [Configure Advertising Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_advertising_sales_management.htm&release=264.0.0&type=5 "Set up key Advertising Sales Management features such as the ad availability calendar, pagination, explicit pricing, and account relationship graphs.") and [Set Up Media Ad Sales Data (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.media_asm_use_asm.htm&release=264.0.0&type=5 "Learn how to build out your ad sales data for Advertising Sales Management and begin to sell, book, and monetize your multimedia advertising campaigns effectively and efficiently.").

Ad sales in Advertising Sales Management are powered by Industries CPQ. Before creating media plans, familiarize yourself with [Order Capture in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_order_capture.htm&type=5&language=en_US).

## Media Plans Overview

Media plans help you organize your ad sales process by providing a step-by-step path that links the entire sales process together. Let's look at the sales process in detail:

1. Create Media Opportunity. This is a prerequisite for the media-planning process.
2. Create Media Plan. From the opportunity, create a media plan and specify ad placement selections. The media plan represents the quote for the sales opportunity.
3. Approve the Quote and Generate a Contract for Signature.
4. Create and Submit the Order. Once the order is signed, use Industries Order Management to route the media plan's line items to ad servers.
5. Process the Order. Send the order through an Order Management orchestration plan. Order line items are sent to the ad server, along with all targeting criteria and details about the ad placement.
6. Add Creatives. Add creatives to ad servers using Ad Operations.

To get started designing and managing media plans in Advertising Sales Management, follow these instructions:

- **[Create a Media Opportunity](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_opportunity.htm&release=264.0.0&type=5)**  
    The first step in the order capture flow is to create an opportunity in Advertising Sales Management. An opportunity represents a pending deal. After you create an opportunity, you can create a media plan and submit the quote for approval.
- **[Create and Submit a Media Plan for Approval](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_a_media_plan_for_approval.htm&release=264.0.0&type=5)**  
    Create a media plan to organize your ad sales process in Advertising Sales Management. Submit the media plan quote for approval before generating the order.
- **[Approve Quotes and Generate Contracts](https://help.salesforce.com/s/articleView?id=ind.media_asm_approve_quotes_and_generate_contracts.htm&release=264.0.0&type=5)**  
    When a media plan quote is submitted in Advertising Sales Management, it must be approved before you can submit the order.
- **[Create and Submit an Ad Sales Order](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_an_order.htm&release=264.0.0&type=5)**  
    After your quote is approved and your customer has signed the contract, create an order in Advertising Sales Management to track the ad products they purchased.
- **[Revise an Ad Sales Order](https://help.salesforce.com/s/articleView?id=ind.media_asm_revise_orders.htm&release=264.0.0&type=5)**  
    Learn how to revise an Advertising Sales Management order that's in the In Progress or Approved state. If necessary, you can add or delete placements or even modify the quantities of different placements in your media plan.
- **[Create Media Plan Bundles](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_media_plan_bundles.htm&release=264.0.0&type=5)**  
    With Advertising Sales Management, create media plan bundles with mandatory and optional placements for digital and program or packaged linear media plans.
- **[Create Programmatic Media Plans in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_programmatic_planning_in_advertising_sales_management.htm&release=264.0.0&type=5)**  
    Learn how to create a media plan in Advertising Sales Management and specify the deal type.
- **[Manage Your Invoices with Salesforce Billing in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_use_salesforce_billing.htm&release=264.0.0&type=5)**  
    Salesforce Billing integrates with Advertising Sales Management to facilitate timely and seamless billing for your services.
- **[Target Ad Sales Customers with Categories and Segments](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_targeting_categories_and_segments.htm&release=264.0.0&type=5)**  
    Target customer groups in Advertising Sales Management using categories and segments. You can customize these categories and segments or create your own for more specific targeting.