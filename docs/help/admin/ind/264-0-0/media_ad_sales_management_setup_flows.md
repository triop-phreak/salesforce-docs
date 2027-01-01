---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f152687e3c386509fd35679c02df0f48e258a4809aece8659bfbae671dfdb4b3
title: Flows for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54de5bba004a886a089ed43e4a6bf7afff94e6cadc8dd075a5a58c09272e9b3f
description: Advertising Sales Management provides a preconfigured flow to automate the process of deciding the goal type of ad placements in media plans based on the configuration of ad placements. To enable the assetization of ad placements and services that are part of an advertisement campaign orders, the admin must activate a preconfigured flow that's provided by Revenue Cloud to assetize products of activated orders.
products:
  - Media
release: "264"
---
# Flows for Advertising Sales Management

Advertising Sales Management provides a preconfigured flow to automate the process of deciding the goal type of ad placements in media plans based on the configuration of ad placements. To enable the assetization of ad placements and services that are part of an advertisement campaign orders, the admin must activate a preconfigured flow that's provided by Revenue Cloud to assetize products of activated orders.

- **[Enable Media Planners and Sales Reps to Decide Ad Placement Goals](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_goals_flow.htm&release=264.0.0&type=5)**  
    Media planners and sales reps can add the percentage or count of impressions or clicks that are intended to be generated for an ad placement in a media plan. The intended impressions or clicks for an ad placement is known as the goal of the ad placement. The type of goal that media planners and sales reps can specify for an ad placement depends factors such as the ad placement's product classification, pricing model, and sponsorship type. Advertising Sales Management provides a preconfigured flow that automatically decides the type of goal that can be added for an ad placement based on the ad placement's configuration. Admins can either override and update the preconfigured flow or create a flow based on the company's goal types.
- **[Flow to Assetize Orders for Advertisement Campaigns](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_flows_assetize.htm&release=264.0.0&type=5)**  
    The admin must activate preconfigured Assetize Order flow to automate process of assetizing all the ad placements and services in advertisement campaign orders when orders are activated. After ad placements and services in an order are assetized, ad operations specialists can amend the order and make tweaks order based on advertiser or agency feedback and campaign performance.