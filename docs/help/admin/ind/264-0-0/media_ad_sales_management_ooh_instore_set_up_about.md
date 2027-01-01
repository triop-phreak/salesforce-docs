---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aea7218db83fbe7e77b3aae8db7d0c1ff11dc02d7a7a1f345dc8d2bba76ba54
title: Out-of-Home and In-Store Media Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2148df1372306f987f3b653a4cb8e8f9bc4315f4de4132ee8824221fc70e822
description: Out-of-home (OOH) and in-store media planning helps planners discover, price, and sell physical ad placements alongside digital media in the quote-to-order process. To make these media types available, configure the catalogs, products, maps, and pricing that support them.
products:
  - Media
release: "264"
---
# Out-of-Home and In-Store Media Products

Out-of-home (OOH) and in-store media planning helps planners discover, price, and sell physical ad placements alongside digital media in the quote-to-order process. To make these media types available, configure the catalogs, products, maps, and pricing that support them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud—Advanced.</td></tr></tbody></table>

- **[Configure Picklist Values for OOH and In-Store Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_picklist.htm&release=264.0.0&type=5)**  
    Configure picklist values for the Product, Ad Quote, Ad Quote Line, and Ad Order Item objects so that your users can create out-of-home (OOH) and in-store products. These values are required to manage these products throughout the media planning workflow.
- **[Configure Ad Availability View Configuration Records for Out-of-Home and In-Store Media Planning](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_ad_availability_view_config_rec.htm&release=264.0.0&type=5)**  
    Configure the map list view, filters, and side panel tabs that planners use to discover out-of-home (OOH) and in-store inventory. Salesforce stores each configuration as an ad availability view configuration record.
- **[Set Up Catalogs and Pricing Elements for OOH and In-Store Media Planning](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_catalogs.htm&release=264.0.0&type=5)**  
    Set up the catalogs, and pricing elements that OOH and in-store products rely on.
- **[Create OOH and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_create_products.htm&release=264.0.0&type=5)**  
    Create products for the out-of-home (OOH) and in-store advertising inventory that you plan to sell.
- **[Create Locations for OOH and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_locations.htm&release=264.0.0&type=5)**  
    Create a location record for each screen, store, or other physical inventory location that you want planners to discover. Include the address or geographic coordinates and other details that help identify the location.
- **[Create Location Groups for OOH and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_location_groups.htm&release=264.0.0&type=5)**  
    Create location groups to organize related physical inventory locations, such as screens or stores. Add the appropriate locations to each group so planners can work with them collectively.
- **[Update Decision Tables for Out-of-Home and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_update_grid_decision_table.htm&release=264.0.0&type=5)**  
    Update the ASM Draft Grid Rules decision tables to make the locations and Promoted SKUs tabs available for applicable line items.
- **[Set Up Sponsored Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_sponsored_prods_about.htm&release=264.0.0&type=5)**  
    Sponsored products connect in-store ad placements with the retail products being advertised. Planners can discover and add eligible products to in-store line items. Admins control which catalogs and products are available for selection.
- **[Prepare the Pricing Context for Location-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_pricing_context_location_pricing.htm&release=264.0.0&type=5)**  
    Location-based pricing calculates rates for out-of-home and in-store products based on the number of stores or screens and the campaign duration. To configure this pricing, prepare the pricing context to support location counts. Then, create and activate a pricing procedure that uses the Per Store Per Week or Per Screen Per Week pricing model. After you create or update products, sync pricing data to make the latest product and pricing information available.
- **[Set Up the Map View for Out-of-Home and In-Store Media Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_map_view.htm&release=264.0.0&type=5)**  
    Turn on the map view so that planners can discover out-of-home (OOH) and in-store media products by location. Then configure the product information and filters available in the map view.
- **[Configure Account-Based Product Disqualification for Sponsored Products](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_account_sponsored_prods.htm&release=264.0.0&type=5)**  
    Configure account-based product disqualification to exclude ineligible products from sponsored product discovery for specific accounts. Create an account lookup field and disqualification data, define and activate a qualification procedure, and connect the procedure to the Discover Promoted SKU flow.