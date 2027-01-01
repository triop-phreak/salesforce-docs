---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4978492d439c39ea1b5645f2653110b8539cf9dc923db0c9cbee292308abbb06
title: Supported Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_supported_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_supported_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65b952e405d05cbb41d301ce0e729af414592a2d34c88bb17a12ae4ed045694b
description: Optionally customize promotion eligibility and visibility. Set up channels so designers can show promotions based on sales channels, or customize Product Discovery to show promotions based on transaction currency instead of account currency.
products:
  - Revenue Cloud
release: "264"
---
# Supported Customizations

Optionally customize promotion eligibility and visibility. Set up channels so designers can show promotions based on sales channels, or customize Product Discovery to show promotions based on transaction currency instead of account currency.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can show promotions based on the transaction currency only if you haven’t set up channel-based promotions.

- **[Set Up Channel-Based Promotions in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_set_up_channels.htm&release=264.0.0&type=5)**  
    Complete this optional setup so your pricing designers can define promotion eligibility based on channels. After setup, Revenue Cloud shows promotions to sales reps, partners, and customers only when they transact from an eligible channel. For example, a company that sells in person, by phone, and on its website can offer different promotions based on where the sale occurs.
- **[Create a Custom Field](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_setup_create_channels_field.htm&release=264.0.0&type=5)**  
    On the Account object, create a custom field to store channels.
- **[Map the Custom Field in Sales Transaction Context Definition](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_map_field_sales_transaction_context.htm&release=264.0.0&type=5)**  
    Add and map the ChannelId\_\_c attribute so promotions show based on channels from product configurator and the Transaction Line Editor.
- **[Create a Promotion Mapping for Product Discovery and Map the Field](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_product_discovery_context.htm&release=264.0.0&type=5)**  
    Add and map the Channel\_\_c attribute so promotions show based on channels on the Browse Catalogs page.
- **[Enable Channels](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_enable_channels.htm&release=264.0.0&type=5)**  
    After you edit the Product Discovery and sales transaction context definitions, update the rule library and enable channels.