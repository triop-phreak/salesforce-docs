---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef896b0a95d36489ac7d5ffc376874f7c296631ee90a6732ed2d320def1bb48e
title: Set Up and Configure Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dcb74425a8b1f989cf1db24dcdc94289ebd33be36faa5c679f551c6d310e256
description: Set up capabilities that enable ad sales admins, media planners, and sales reps to manage the company's ad sales business in Salesforce. Provide users the permissions they require based on their roles and responsibilities in the company. Configure your Salesforce instance to meet your company's ad sales business requirements.
products:
  - Media
release: "264"
---
# Set Up and Configure Advertising Sales Management

Set up capabilities that enable ad sales admins, media planners, and sales reps to manage the company's ad sales business in Salesforce. Provide users the permissions they require based on their roles and responsibilities in the company. Configure your Salesforce instance to meet your company's ad sales business requirements.

- **[General Settings for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_general.htm&release=264.0.0&type=5)**  
    Provide employees in your company access to perform their everyday ad sales responsibilities in Salesforce and system integrators permissions to create process for external integrations. Turn on Advertising Sales Management and Revenue Cloud features that power your ad sales business. Add picklist values for Advertising Sales Management objects based on your business requirements and add Sales Transaction Type records.
- **[Context Definition for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context.htm&release=264.0.0&type=5)**  
    The MediaPlanTransactionContext plays a key role behind-the-scenes in managing actions related to the ad sales lifecycle such as creating quotes for media plans, converting quotes to orders, amending orders, and enabling callouts to external ad servers using Dynamic Revenue Orchestrator. The context definition consists of the required standard object mappings and the context tags that populate information in media plans and orders.
- **[Set Up Product Configurator for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_configurator.htm&release=264.0.0&type=5)**  
    The ad sales admin can design attibute-based rules for products and services. For example, a simple rule can hide invalid attributes when media planners and sales reps configure the an ad placement in a media plan. Admins must set up Product Configurator to enable ad sales admins to create product attribute rules.
- **[Pricing Procedures for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing.htm&release=264.0.0&type=5)**  
    Advertising Sales Management provides a default pricing procedure to calculate the prices of ad placements in media plans and orders. Admins must update the make a copy of the default pricing procedure and associate it with the context definition that's created by extending the standard MediaPlanTransactionContext context definition. Along with the procedure for product pricing, the admin must also configure the pricing produce that's used to display product prices when media planners and sales reps select products to add to a media plan or media proposal.
- **[Flows for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_flows.htm&release=264.0.0&type=5)**  
    Advertising Sales Management provides a preconfigured flow to automate the process of deciding the goal type of ad placements in media plans based on the configuration of ad placements. To enable the assetization of ad placements and services that are part of an advertisement campaign orders, the admin must activate a preconfigured flow that's provided by Revenue Cloud to assetize products of activated orders.
- **[Configure Salesforce Document Generation for Pitch Decks (Beta)](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pitch_deck.htm&release=264.0.0&type=5)**  
    Media planners and sales reps can generate branded pitch decks for their media proposals. To generate pitch decks for media proposals, Salesforce Document Generation is used. Admins have to configure Salesforce Document Generation to enable media planners and sales reps to generate pitch decks in their preferred formats.
- **[Term-Based Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_term_based_setup_about.htm&release=264.0.0&type=5)**  
    Retail media networks sell term-based products for a set length of time, for example a 12-month subscription to sell supplemental services. Get your org ready to sell term-based products by configuring the product and its selling model, making the media type available, and setting up the line item and the side panel.
- **[Out-of-Home and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_about.htm&release=264.0.0&type=5)**  
    Out-of-home (OOH) and in-store media planning helps planners discover, price, and sell physical ad placements alongside digital media in the quote-to-order process. To make these media types available, configure the catalogs, products, maps, and pricing that support them.
- **[Ratings KPIs for Linear Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_ratings_intro.htm&release=264.0.0&type=5)**  
    Maximize pricing integrity and operational efficiency in converged media environments by using ratings KPIs. Use ratings KPIs to calculate and show the projected performance and reach of linear media products. Planners can use ratings KPIs, such as Gross Rating Points (GRPs) to quantify total audience exposure and share to track the percentage of active viewers tuned into a specific program.
- **[Multi-Ad Server Support for Check Availability](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_multi_adserver_about.htm&release=264.0.0&type=5)**  
    Advertising Sales Management supports integration with multiple ad servers for the check availability feature. Use this feature to route availability checks to different ad servers based on the media plan line item's ad server record.
- **[Data 360 Target Segment Integration (Beta)](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_data_360_taregt_segment_config_about.htm&release=264.0.0&type=5)**  
    Use first-party audience segments from Data 360 when you define targeting for media plan line items in Advertising Sales Management. The integration fetches segment information from Data 360 and stores the values needed for targeting in Advertising Sales Management.
- **[Quote Line Groups](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_quote_line_groups_setup.htm&release=264.0.0&type=5)**  
    Quote line groups help media planners arrange placements by categories such as package, channel, audience, or service level while retaining familiar media plan functions. Turn on quote line groups so that media planners can organize line items in media plans and orders. When you use this feature, new media plans include a default group for line items.
- **[Customizations in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization.htm&release=264.0.0&type=5)**  
    The Media Ad Sales Management app is a one-stop shop where ad sales admins, media planners, and sales reps can complete their one-time or everyday tasks related to configuring targeting options, managing opportunities, media proposals, media plans, and converting media plans to orders. Admins can customize the Media Ad Sales Management app based on the typical ways in which the company’s ad sales admins, media planners, and sales reps are most likely to interact with the app.
- **[Additional Capability Setup in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_additional.htm&release=264.0.0&type=5)**  
    Advertising Sales Management includes features and capabilities that publishers can use to extend and scale their ad sales operations. Admins can set up these additional capabilities based on their company's business requirements.