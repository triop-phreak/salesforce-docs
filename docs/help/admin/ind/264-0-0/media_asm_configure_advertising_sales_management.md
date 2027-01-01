---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1d9113771c429afeaf775e49689fcc3b2d89a3ce16485034f466df68b7502fa
title: Configure Advertising Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_configure_advertising_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_advertising_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb378846b6652dbf9b66333d34eb2e56fb6ff8e4a3dc502feb909c88bcde2bf5
description: Set up key Advertising Sales Management features such as the ad availability calendar, pagination, explicit pricing, and account relationship graphs.
products:
  - Media
release: "264"
---
# Configure Advertising Sales Management (Managed Package)

Set up key Advertising Sales Management features such as the ad availability calendar, pagination, explicit pricing, and account relationship graphs.

- **[Deploy Relationship Graphs for Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_actionable_relationship_center_arc_in_media_cloud.htm&release=264.0.0&type=5)**  
    Use Actionable Relationship Center (ARC) to view the relationships among people and businesses in an interactive graph. Advertising Sales Management provides some templates that you can customize to suit your business needs.
- **[Disable Rounding Off on Requested Units in the Media Planning Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_rounding_off_on_requested_units_in_the_media_planning_grid.htm&release=264.0.0&type=5)**  
    By default, Advertising Sales Management rounds off the number of requested ad units to the nearest factor of the specified unit of measure. Use the AdSalesCpqPricingVariableCalcHook and AdSalesPricingVariableCalc interface implementations to stop rounding off the requested ad units in the media planning grid.
- **[Enable Explicit Pricing for Media Placements](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_explicit_pricing.htm&release=264.0.0&type=5)**  
    By default, every time you update an attribute of a media placement, the call to calculate the price is triggered. For performance efficiency, enable explicit pricing to reduce the number of triggered calls.
- **[Enable the Optimized Fetch Products Feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature.htm&release=264.0.0&type=5)**  
    Improve the usability and response time of your Advertising Sales Management app by optimizing how products are fetched on the media planning grid.
- **[Extend the Spot Calendar](https://help.salesforce.com/s/articleView?id=ind.media_asm_extend_the_spot_calendar.htm&release=264.0.0&type=5)**  
    Learn how to extend the spot calendar for Advertising Sales Management in Media Cloud.
- **[Customize the Radio Spot Calendar Style and Display](https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_radio_spot_calendar_style_and_display.htm&release=264.0.0&type=5)**  
    With Winter '25, you can customize the style and display of the spot calendar on the Radio planning grid. The styling of the cells depends on the adOmniCss.css component in the static resource files.
- **[Modify the Media Placement Configuration Grid](https://help.salesforce.com/s/articleView?id=ind.media_asm_modify_the_media_placement_configuration_grid.htm&release=264.0.0&type=5)**  
    Customize the Media Placement Configuration grid in the Create Media Plan workflow to suit your unique business requirements.
- **[Configure Order Revision Grid for Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_asm_configure_order_rev_grid.htm&release=264.0.0&type=5)**  
    Customize the order revision grid to enable users to update media plan quote line items even after an order is created. Control the fields and actions on the grid by setting specific fields to be editable or read-only, and manage access to custom actions to meet flexible business requirements.
- **[Set Up the Ad Availability Calendar](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_avails_calendar.htm&release=264.0.0&type=5)**  
    Complete the following steps to set up the Avails Calendar in your Advertising Sales Management org.
- **[Set Up Pagination for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_pagination.htm&release=264.0.0&type=5)**  
    Set up the pagination feature for improved response times from Advertising Sales Management.
- **[Set Up Budget Calculation](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_budget_calculation.htm&release=264.0.0&type=5)**  
    In a line item, you can enter a specific budget, impressions, or clicks. This allows you to tailor your strategies based on the resources allocated to each line item. This flexibility makes sure that you can improve the campaigns effectively, aligning the spending and engagement strategies with your overall business objectives.
- **[Update Maximum Quantity Limit for a Product](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_maximum_quantity_limit_for_a_product.htm&release=264.0.0&type=5)**  
    In a line item, when the quantity exceeds the maximum quantity limit defined in the product, the effective requested units and effective quantity aren’t correctly updated. You must set a value higher than quantity for the maximum quantity in Vlocity Product Designer so the pricing model works as expected.
- **[Verify Vlocity Integration Setting Custom Metadata Type](https://help.salesforce.com/s/articleView?id=ind.media_asm_view_vlocity_integration_setting_custom_metadata_type.htm&release=264.0.0&type=5)**  
    Custom metadata types are configuration objects whose records are metadata rather than data. The Vlocity Integration Setting custom metadata type uses the Named Credential created while setting up Google Ad Manager, and are used by DataRaptors while preparing the payload during the callout to the external ad server.
- **[Advertising Sales Management Error Message Handling Framework](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_message_handling_framework.htm&release=264.0.0&type=5)**  
    The Advertising Sales Management error message handling framework for line items shows messages, such as Success, Failure, or Warning, as the response for all Integration Procedures called from the Lightning web components. These messages appear as toast messages.