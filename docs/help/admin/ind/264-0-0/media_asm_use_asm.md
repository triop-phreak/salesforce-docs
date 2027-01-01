---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a123ca99442bab59aa38eff08ef36d8918541d266c53c1ddc7582198c197061
title: Set Up Media Ad Sales Data (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_use_asm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_use_asm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c599588d2c050a830ce54ebd556e157f6028ae5902a54b885fa798d2aebbde4e
description: Learn how to build out your ad sales data for Advertising Sales Management and begin to sell, book, and monetize your multimedia advertising campaigns effectively and efficiently.
products:
  - Media
release: "264"
---
# Set Up Media Ad Sales Data (Managed Package)

Learn how to build out your ad sales data for Advertising Sales Management and begin to sell, book, and monetize your multimedia advertising campaigns effectively and efficiently.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

Ensure that you have completed all the tasks to deploy and configure Advertising Sales Management before you set up your ad sales data.

To set up media ad sales data, create records including:

- Ad Server Records
- Print, Digital, TV , and Radio Ad Products

After you've created the necessary Advertising Sales Management ad data, you can enter opportunities and convert them to orders.

The opportunity to order process follows this workflow:

1. [Create an Opportunity](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_opportunity.htm&release=264.0.0&type=5 "The first step in the order capture flow is to create an opportunity in Advertising Sales Management. An opportunity represents a pending deal. After you create an opportunity, you can create a media plan and submit the quote for approval."). The opportunity is the entity for which you create the media plan.
2. [Create and Submit a Media Plan for Approval](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_a_media_plan_for_approval.htm&release=264.0.0&type=5 "Create a media plan to organize your ad sales process in Advertising Sales Management. Submit the media plan quote for approval before generating the order."). The media plan contains all the line item information such as budget, product, pricing, and ad placement details. After you submit the media plan, you can generate a quote for approval.
3. [Approve Quotes and Generate Contracts](https://help.salesforce.com/s/articleView?id=ind.media_asm_approve_quotes_and_generate_contracts.htm&release=264.0.0&type=5 "When a media plan quote is submitted in Advertising Sales Management, it must be approved before you can submit the order."). The quote must be approved for the contract to be generated. After you generate the contract, send it to the customer to digitally sign.
4. [Create and Submit an Ad Sales Order](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_an_order.htm&release=264.0.0&type=5 "After your quote is approved and your customer has signed the contract, create an order in Advertising Sales Management to track the ad products they purchased."). This is the final step in the workflow. After the contract has been signed, create and submit the order to Industries Order Management through the CPQ QuoteToOrder API. As part of this process, you must also complete a mandatory manual step in Google Ad Manager to associate a creative with the order.

- **[Create Accounts for Media Ad Sales](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_account.htm&release=264.0.0&type=5)**  
    There are three account types that you can create in Advertising Sales Management: Advertiser, Agency, and Brand.
- **[Create Ad Server Records](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_ad_server_records.htm&release=264.0.0&type=5)**  
    Create these records to support ad server integration with Advertising Sales Management.
- **[Import Demographic Codes to Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_import_demographic_codes.htm&release=264.0.0&type=5)**  
    A demographic code is unique for a specific combination of audience attributes. Specify a demographic code for your TV ad placements and make sure your advertisement reaches the intended target audience.
- **[Set Up Date Range Based Rate Types](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_date_range_based_rate_types.htm&release=264.0.0&type=5)**  
    Create the required picklists, add picklist values, and update object types to support the addition of rate types based on date ranges (such as Cost per Week or Cost per Day). You need to perform these steps only one time in your Advertising Sales Management org. If you’ve already performed any of these steps in your org, you can skip that particular step and proceed to the next step.
- **[Set Up Print Media Ad Products](https://help.salesforce.com/s/articleView?id=ind.media_asm_print_set_up_product.htm&release=264.0.0&type=5)**  
    To sell print media placements through Advertising Sales Management, create your print media ad product records.
- **[Set Up Digital Media Products](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_digital_media_product.htm&release=264.0.0&type=5)**  
    To sell digital media placements through Advertising Sales Management, create your digital media ad product records.
- **[Set Up TV Ad Products](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_tv_ad_product.htm&release=264.0.0&type=5)**  
    To sell TV ad placements through Advertising Sales Management, set up your TV ad product records.
- **[Set Up Radio Ad Products](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_radio_ad_product.htm&release=264.0.0&type=5)**  
    To sell radio ad placements through Advertising Sales Management, set up your radio ad product records.
- **[Associated Media Bundles Setup](https://help.salesforce.com/s/articleView?id=ind.media_asm_associated_media_bundles_setup.htm&release=264.0.0&type=5)**  
    Use associated media bundles to deliver integrated proposals to advertisers and agencies. Set up auto-add rules so that when you add a product to the media planning grid, associated products across media types are automatically added. To support associated media bundles, extend the media placement grid configuration to honor package codes and product codes. Advertising Sales Management uses Business Rules Engine (BRE) and Omnistudio components to support the addition of associated media placements to the media planning grid.
- **[Create Ad Space Groups in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_ad_space_groups.htm&release=264.0.0&type=5)**  
    In Advertising Sales Management, you can group multiple Ad Spaces into an Ad Space Group.