---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d60bb19706472d77a54ac7ee3808222ac0b6ae60b9ef5a2da9bf37de1cb63a52
title: Examples of Customized Pricing for Ad Placements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00228615f5633a7c0db42a6d6b20fb7d4417677e7d8eadb252f806500a07d613
description: Publishers can offer discounts on ad placements to advertisers and agencies based different ad placement attributes such as ad spaces, creative sizes, and segment values. To ensure that when media planners or sales reps add an ad placement to a media plan, the price of the ad placement is calculated considering the applicable discounts, admin must create decision tables to decide the discount rules and ensure that the pricing procedure for the ad sales business runs the decision tables while deciding the price of ad placement. Advertising Sales Management supports the CPM and CPC pricing models by default but admins can configure pricing models such as CPA.
products:
  - Media
release: "264"
---
# Examples of Customized Pricing for Ad Placements

Publishers can offer discounts on ad placements to advertisers and agencies based different ad placement attributes such as ad spaces, creative sizes, and segment values. To ensure that when media planners or sales reps add an ad placement to a media plan, the price of the ad placement is calculated considering the applicable discounts, admin must create decision tables to decide the discount rules and ensure that the pricing procedure for the ad sales business runs the decision tables while deciding the price of ad placement. Advertising Sales Management supports the CPM and CPC pricing models by default but admins can configure pricing models such as CPA.

- **[Configure Decision Tables and Pricing Procedure for Ad Placement Attribute-Based Discounts (Example)](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_dt.htm&release=264.0.0&type=5)**  
    Admins can configure decision tables that decide the discounts that are applicable for ad placements in a media plan based on the attributes of the ad placements. The pricing procedure of your ad sales business uses the decision tables to calculate the price of ad placements after considering the applicable discounts. Advertising Sales Management supports discounting based on ad placement attributes such as ad spaces, creative sizes, and targeting values.
- **[Configure a Pricing Model of Your Choice (Example)](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_model.htm&release=264.0.0&type=5)**  
    Advertising Sales Management supports the CPM and CPC pricing models by default. If your company also uses pricing models such as CPA and CPD, admins can configure the required to records to support the other pricing models of your company. This example walks your through the configuration of the CPA pricing model.