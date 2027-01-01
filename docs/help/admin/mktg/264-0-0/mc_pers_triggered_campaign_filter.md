---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93823dc96f78828c6bca84d77c73b2f1112d7d9056ffaf7ff01ef2e369106074
title: Filters for Triggered Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89eb5099fc8825f4f9c605a7d4be03473511e39a4cde7776a8bd26569156873a
description: You can apply user behavior or catalog filters for some triggered campaigns to refine qualification for trigger activation. A user behavior filter is based on customer interaction with the trigger items. A catalog filter is based on catalog attributes. For example, you can add a catalog filter to a product back in stock trigger to have it activate only if the item price is less than $100. Or, you can add a behavior filter so the trigger only activates if the user favorites the product.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Filters for Triggered Campaigns

You can apply user behavior or catalog filters for some triggered campaigns to refine qualification for trigger activation. A user behavior filter is based on customer interaction with the trigger items. A catalog filter is based on catalog attributes. For example, you can add a catalog filter to a product back in stock trigger to have it activate only if the item price is less than $100. Or, you can add a behavior filter so the trigger only activates if the user favorites the product.

- **[Behavior Filters](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_behavior_filter.htm&release=264.0.0&type=5)**  
    A user behavior filter is based on customer interaction with the trigger items. Your developer configures these item actions in your account. You can add multiple user behavior filters, and the user must meet all the criteria to qualify for the trigger.
- **[Catalog Filters](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_catalog_filter.htm&release=264.0.0&type=5)**  
    A catalog filter is based on the catalog attributes and dimensions that you’ve assigned to the item type.