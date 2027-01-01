---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab5e31c3d1650834028c4349ff393b2845cb39f1257837464d51e8c0c09b859
title: Multi-Site Quote and Order Capture for Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_multi_site_quote_and_order_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_multi_site_quote_and_order_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fbba75f51265becd21a79a7c9ddbd60543c2cbd4a811baa8729c525eab1ab1f
description: Communications & Media Energy & Utilities businesses can have thousands of locations, service accounts, or subscribers for which to create quotes or orders. Salesforce provides a solution to group individual locations, service accounts, or subscribers and to apply the same product configuration to each group member.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Multi-Site Quote and Order Capture for Industries CPQ

Communications & Media Energy & Utilities businesses can have thousands of locations, service accounts, or subscribers for which to create quotes or orders. Salesforce provides a solution to group individual locations, service accounts, or subscribers and to apply the same product configuration to each group member.

You can create either of the following structures:

- Single — Groups map to line items of a single quote or order.
- Multiple — Group members map to child quotes or orders of a parent quote or order.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Generate a Quote for ABC Hotels in the Netherlands

SitePoint Communications is a supplier of telecom services, focused on the commercial and residential market. SitePoint has been contacted by ABC Hotels, a large hotel chain, requesting a quote for internet and cable services.

The ABC Hotels network contains a range of service locations that require internet services for their commercial operations in multiple cities in the Netherlands. SitePoint must organize the ABC Hotels service locations into groups so that the appropriate product can be selected for each group. This organization allows SitePoint to quote the best overall price to ABC Hotels.

After they receive a list of all the service locations from ABC Hotels, SitePoint can group the service locations, add the products to the service location groups, add groups to the Industries CPQ Cart, price and validate the quote for multiple service locations, convert the quote to an order, and submit the final order.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Generate a Quote for Krystal Water Inc.

Lightning Energy Inc. is a nationwide energy supplier focused on the commercial and industrial energy market. Lightning Energy has been contacted by Krystal Water, a large water utility firm, requesting a quote for electricity supply. Krystal Water’s network contains a wide variety of premises that require electricity for operations such as filtration plants, pumping stations, and pipeline valves. Lightning Energy must organize Krystal Water's premises into groups so that the appropriate product can be selected for each group. This structure allows Lightning Energy to quote the best overall price to Krystal Water. After they receive a list of all the service points, premises, and accounts from Krystal Water, Lightning Energy Inc. can group the premises, add the products to the premises groups, add groups to Industries Cart, price and validate the quote for multiple premises at once, convert the quote to an order, and submit the final order.

The following steps provide an overview of the Multi-Site workflow. Go to the relevant section to view details for each task in the process.

Product and pricing managers must complete these tasks:

- Define your products and their prices. See [Enterprise Product Catalog (EPC)](https://help.salesforce.com/s/articleView?id=ind.comms_enterprise_product_catalog__epc_.htm&release=264.0.0&type=5 "Salesforce' s Enterprise Product Catalog (EPC) enables you to introduce and effectively manage a portfolio of products that are relevant to customers, released at the most opportune time, and at a low cost. EPC helps you manage the end-to-end processes and product data relevant to the product development, product launch, and in-life product management activities of your organization.") and [Industries Configure, Price, Quote (CPQ)](https://help.salesforce.com/s/articleView?id=ind.comms_industries_configure__price__quote__cpq_.htm&release=264.0.0&type=5 "Industries CPQ simplifies complex sales processes by ensuring accurate quotes and efficient order capture. It's available in both Angular and Lightning Web Components (LWC) versions, with the enahnced LWC CPQ offering enhanced performance and usability.").
- For Energy & Utilities, it's especially important to enable usage pricing. See [Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&release=264.0.0&type=5 "Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.").

An administrator must complete these tasks for multi-site quotes and orders.

1. Define your location objects, such as Service Points, Premises, and Accounts. See [Define Multi-Site Objects](https://help.salesforce.com/s/articleView?id=ind.comms_define_multi_site_objects.htm&release=264.0.0&type=5 "The Fall '19 and Winter '20 releases only supported the use of Service Point objects for Multi-Site locations. The Fall '20 release supports Service Point, Premises, Subscriber, and Service Account objects out of the box. You can configure additional objects.").
2. Configure any customizations you need. For example, you allow users to choose the single or multiple structures, which objects can be grouped, and which object fields are displayed. See [Configure Multi-Site Customizations](https://help.salesforce.com/s/articleView?id=ind.comms_configure_multi_site_customizations.htm&release=264.0.0&type=5 "You can customize some aspects of the Multi-Site feature, such as which objects can be in groups and which object fields are displayed.").
3. To use the Lightning Web Components interface, complete [Deploy Industries CPQ in LWC for Winter '22](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_for_winter__22.htm&type=5&language=en_US) and [Add Multisite Custom Record Types to Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_add_multisite_custom_record_types_to_industries_cpq_in_lwc.htm&type=5&language=en_US).

A sales agent uses the following workflow to create multi-site quotes and orders.

1. Create an opportunity, a parent quote, or a parent order with a single or multiple structure, and groups.
    
    See [Create a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5 "When you create a master quote or order from an opportunity, it’s linked to the account with which the opportunity is associated. You can create multi-site groups based on the service points, premises, service accounts, subscribers, and other objects associated with the account. After you add and configure products, promotions, and discounts to a group, you can then apply them to all the individual members of the group. At that point, a child quote or order is created for each group member.").
2. Apply product configurations to groups, validate and price, and submit.
    
    For the Lightning Web Components interface, see [Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5 "After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.").
    
    For the Angular JS interface, use one of the following options.
    
    - For a single parent quote or order, assign groups to line items, validate, price, and submit in the Cart. See [Validate and Price a Single Quote or Order](https://help.salesforce.com/s/articleView?id=ind.comms_validate_and_price_a_single_quote_or_order.htm&type=5&language=en_US).
    - For multiple child quotes or orders, you can assign products, validate, price, and submit in the Cart. See [Validate and Price Multiple Quotes or Orders](https://help.salesforce.com/s/articleView?id=ind.comms_validate_and_price_multiple_quotes_or_orders.htm&type=5&language=en_US).
    - For multiple child quotes or orders, you can assign products in the Cart, then validate, price, and submit on the groups page.
3. View the resulting Orders and related Assets. See [View Multi-Site Orders on the Account Record Page](https://help.salesforce.com/s/articleView?id=ind.comms_view_multi_site_orders_on_the_account_record_page.htm&release=264.0.0&type=5 "After you create and submit a master Order, you can view the Orders and related Assets on the record page of the Account associated with the original Opportunity.").
4. Use an external pricing engine if necessary. See [Price a Master Quote Using an External Pricing Engine](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5 "You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.").

- **[Define Multi-Site Objects](https://help.salesforce.com/s/articleView?id=ind.comms_define_multi_site_objects.htm&release=264.0.0&type=5)**  
    The Fall '19 and Winter '20 releases only supported the use of Service Point objects for Multi-Site locations. The Fall '20 release supports Service Point, Premises, Subscriber, and Service Account objects out of the box. You can configure additional objects.
- **[Configure Multi-Site Customizations](https://help.salesforce.com/s/articleView?id=ind.comms_configure_multi_site_customizations.htm&release=264.0.0&type=5)**  
    You can customize some aspects of the Multi-Site feature, such as which objects can be in groups and which object fields are displayed.
- **[Manage Multi-Site Groups From Opportunities in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_manage_multi_site_groups_from_opportunities_in_industries_cpq.htm&release=264.0.0&type=5)**  
    You can create, add members to, remove members from, delete, search within, and filter groups from opportunity records. You can then use these groups when creating multi-site quotes or orders.
- **[Create a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5)**  
    When you create a master quote or order from an opportunity, it’s linked to the account with which the opportunity is associated. You can create multi-site groups based on the service points, premises, service accounts, subscribers, and other objects associated with the account. After you add and configure products, promotions, and discounts to a group, you can then apply them to all the individual members of the group. At that point, a child quote or order is created for each group member.
- **[Validate, Price, and Submit a Multi-Site Quote or Order in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_validate__price__and_submit_a_multi_site_quote_or_order_in_industries_cpq.htm&release=264.0.0&type=5)**  
    After you add products to a group and create the child quotes and orders, you can validate and price the quote or order for multiple locations. You can then submit the final orders in the Group Cart. You can only validate, price, and submit multi-site quotes and orders in the Industries CPQ Cart.
- **[View Multi-Site Orders on the Account Record Page](https://help.salesforce.com/s/articleView?id=ind.comms_view_multi_site_orders_on_the_account_record_page.htm&release=264.0.0&type=5)**  
    After you create and submit a master Order, you can view the Orders and related Assets on the record page of the Account associated with the original Opportunity.
- **[Price a Master Quote Using an External Pricing Engine](https://help.salesforce.com/s/articleView?id=ind.comms_price_a_master_quote_using_an_external_pricing_engine.htm&release=264.0.0&type=5)**  
    You can price a Multi-Site Quote or Order by getting prices from pricing sources defined within CME, such as price lists, or through a third party pricing application.