---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8b8e00258d1096c06e3bb27a11f07e2ba85ffc13a5e2af4ff69db087fe644d7
title: General Settings for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf060fa26b6bba4bed73376f6f152c8fcf2c11015755a42ff4cec7259b063238
description: Provide employees in your company access to perform their everyday ad sales responsibilities in Salesforce and system integrators permissions to create process for external integrations. Turn on Advertising Sales Management and Revenue Cloud features that power your ad sales business. Add picklist values for Advertising Sales Management objects based on your business requirements and add Sales Transaction Type records.
products:
  - Media
release: "264"
---
# General Settings for Advertising Sales Management

Provide employees in your company access to perform their everyday ad sales responsibilities in Salesforce and system integrators permissions to create process for external integrations. Turn on Advertising Sales Management and Revenue Cloud features that power your ad sales business. Add picklist values for Advertising Sales Management objects based on your business requirements and add Sales Transaction Type records.

- **[Role-Based Permission for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_roles.htm&release=264.0.0&type=5)**  
    Admins provide users access to capabilities based on the user's role in the company. In a publishing company, admins must provide ad sales admins, media planners, and sales reps the permission that they require to manage the company's ad sales business. Grant the necessary permissions to system integration users who execute APIs to external systems.
- **[Enable Features for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_enable.htm&release=264.0.0&type=5)**  
    Turn on settings in your org that enable Advertising Sales Management and its associated features.
- **[Optimize Media Plans for Elaborate Advertiser and Agency Requirements](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_partial_hydration.htm&release=264.0.0&type=5)**  
    Advertisers and agencies often have extremely complex or robust requirements for their advertisement campaigns. For example, ad placements in media plans that are targeted for large campaigns or long running campaigns can have nuanced targeting criteria and a large set of creative sizes. To ensure that media planners and sales reps are able to design elaborate ad placement configurations, create ad availability view configurations.
- **[Page Layout Changes for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_fields.htm&release=264.0.0&type=5)**  
    Some of the object fields provided with Advertising Sales Management aren't added to the default page layouts in your Salesforce instance. Based on the company's requirements, add the fields that ad sales admins are most likely to use while adding media properties, product portfolio, and targeting options in Salesforce. Create a page layout that's tailored for direct-sales advertisement campaigns.
- **[Required Picklist Values for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_picklist_values.htm&release=264.0.0&type=5)**  
    Configure picklist values for a list of Advertising Sales Management object fields to enable ad sales admins, media planners, sales reps, and ad operations specialists to manage the company's ad sales business in Salesforce.
- **[Required Object Records to Work with Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_record.htm&release=264.0.0&type=5)**  
    Media proposals and media plans are represented as quotes in Salesforce. To ensure quotes that represent media proposals open in the Proposal Builder and to ensure that media plans can be saved as templates, admins must create Sales Transaction Type records. Along with sales transaction types, admins also need to create an attribute definition that represents the ad product pricing models that Advertising Sales Management supports by default.