---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc7dc35cb2f5146f426f0a158d2c0345126de72b2b3fb0a90ccecbfbdc7cac4a
title: Map Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_map_line_item_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_map_line_item_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42c2ab4bb5d7a35d7834c998c080b7e0ac927a5cd64512fdfe476d6b506f40f5
description: The Map Line Item element is used for precise mapping of variables. It maps variables at the main line item level and sub-line item levels, which are created when multiple transactions occur on the same line item within different pricing elements.
products:
  - Revenue Cloud
release: "264"
---
# Map Line Item

The Map Line Item element is used for precise mapping of variables. It maps variables at the main line item level and sub-line item levels, which are created when multiple transactions occur on the same line item within different pricing elements.

This element is valuable for mapping variables in both discovery and pricing processes. It must be placed second in line, immediately following either the Discovery Settings or Pricing Settings element.

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Map Line Item element to map your variables to the appropriate context tags at both the context node level and the child node level.
    
    ![Map Line Element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_pricing_setting_map_line.png)

- **[Map Line Item Limits](https://help.salesforce.com/s/articleView?id=ind.pricing_map_line_item_limits.htm&release=264.0.0&type=5)**  
    Before you add the Map Line Item element to a pricing procedure, review these limitations and configuration requirements.