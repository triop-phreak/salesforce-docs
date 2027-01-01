---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98689dffef7e737762dec695dfb80bf29e878fa1c9e1b8c512ffffc0b0ab6093
title: Map the Custom Field in Sales Transaction Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_map_field_sales_transaction_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_map_field_sales_transaction_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23fd1c1e2b2f5ba026ea9d55bb6a4d3dede3a41f845784bccc98085a516daae1
description: Add and map the ChannelId__c attribute so promotions show based on channels from product configurator and the Transaction Line Editor.
products:
  - Revenue Cloud
release: "264"
---
# Map the Custom Field in Sales Transaction Context Definition

Add and map the ChannelId\_\_c attribute so promotions show based on channels from product configurator and the Transaction Line Editor.

## Add an Attribute

1. From Setup, find and select **Context Definitions**.
2. On the Custom Definitions tab, click your [extended SalesTransactionContext context definition](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&type=5&language=en_US), and then click **Edit**.
3. Click **Next** until you reach the Edit Attributes page.
4. On the Edit Attributes page, add the ChannelId\_\_c attribute to the SalesTransaction node.
    1. Click **SalesTransaction**.
    2. Click **Add Attributes**.
    3. Enter the name as ChannelId\_\_c.
    4. For Type, select **Input**.
    5. For Data Type, select **String**.
    6. Click **Next**.
    7. On the Edit Attribute Tags page, click **Generate All Tags**, and then click **Retain and Regenerate**.
    8. Save your changes.

## Map the Attribute

1. Open QuoteEntitiesMapping.
    1. Click ![Context Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Context_Definitions.png) next to QuoteEntitiesMapping, and then select **Edit SObject Mapping**.
    2. Select **Mark as Default**, and then click **Map**.
    3. If you see the “The New Context Mapping UI Is Here!” window, click **Proceed**.
2. Map the ChannelId attribute depending on whether you’ve turned on the [Create Quotes Without a Related Opportunity setting on the Quote Settings page](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US).
    - If you’ve turned on the setting, map **ChannelId\_\_C** in SalesTransaction to **Quote** > **QuoteAccount** > **Engagement\_Channel\_Type\_\_c** > **Id**.
        
        ![The QuoteEntitiesMapping section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/revenue_promotions_quoteEntitiesMapping.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note To learn how to use fields that have a lookup relationship, see [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
    - If you haven’t turned on the setting, map **ChannelId\_\_C** in SalesTransaction to **Quote** > **Account** > **Engagement\_Channel\_Type\_\_c** > **Id**.
3. Save your changes.
4. Click ![Back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Back.png) to return to the context definition page.
5. Open OrderEntitiesMapping.
    1. Click ![Context Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Context_Definitions.png) next to OrderEntitiesMapping, and then select **Edit SObject Mapping**.
    2. Click **Map**.
    3. If you see the “The New Context Mapping UI Is Here!” window, click **Proceed**.
6. Map the **ChannelId\_\_C** attribute in SalesTransaction to **Order** > **Account** > **Engagement\_Channel\_Type\_\_c** > **Id**.
7. Save your changes.
8. Activate the context definition.