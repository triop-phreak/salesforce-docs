---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c718c7114ddd40dba764678beadab16732c043d55c944396775e19a1efae47a0
title: Implement Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51ea216a6949c2650527a63d369aacc65a863103215f26fe1b44fe4b7878fa7d
description: Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Implement Order Management

Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.

- **[Prerequisites for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_before_you_begin.htm&release=264.0.0&type=5)**  
    There are a few mandatory steps to take before setting up Order Management. Some of these steps depend on which Commerce product you’re running. Additionally, there are a few optional steps you can take before proceeding with the setup.
- **[Order Management Users and Permissions](https://help.salesforce.com/s/articleView?id=commerce.om_impl_users.htm&release=264.0.0&type=5)**  
    To access Order Management features, users need the System Administrator profile or either the Standard Platform User profile or the Identity User profile along with the Salesforce Order Management feature permission set license. Users also require access to the Order Management console app and to any customizations that you implement. Order Management includes some persona-based permission sets that you can use as is or clone and customize.
- **[Configure Service Flow Reasons](https://help.salesforce.com/s/articleView?id=commerce.om_impl_canc_disc_return.htm&release=264.0.0&type=5)**  
    When a customer service representative (CSR) services an order, they often have to select from a list of reasons, such as Wrong Item or Customer Changed Mind. Order Management provides some default reason values, but you can add more. Up to 2000 reasons can show on each flow’s return picklist.
- **[Map Reasons to Service Flows](https://help.salesforce.com/s/articleView?id=commerce.om_map_reason_codes.htm&release=264.0.0&type=5)**  
    Reduce the time and effort it takes to service orders by only showing reasons relevant to the current service flow. For example, when a Customer Service Representative (CSR) processes a return, they only see the return-related reasons in the reason picklist. Up to 2000 reasons can show on each flow’s reason picklist.
- **[Configure Gross Tax Display](https://help.salesforce.com/s/articleView?id=commerce.om_impl_tax_display.htm&release=264.0.0&type=5)**  
    If you only do business in a locale that uses net taxation, such as sales tax, no extra configuration is needed. If you do business in a locale that uses gross taxation, such as value-added tax (VAT), you need to configure your page layouts to display amounts that combine prices and taxes. If you’re using multiple currencies, add a user profile for service agents and create page layouts that use gross tax fields.
- **[Configure Access to the Console App](https://help.salesforce.com/s/articleView?id=commerce.om_impl_console_app_access.htm&release=264.0.0&type=5)**  
    Provide access to the console app for a permission set.
- **[Import Historical Order Data](https://help.salesforce.com/s/articleView?id=commerce.om_impl_historical_orders.htm&release=264.0.0&type=5)**  
    After you start using Order Management in production, you can import historical order data from a legacy system for reference purposes.
- **[Payment Processing for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_processing.htm&release=264.0.0&type=5)**  
    To let Order Management execute payment authorizations, captures and issue refunds, integrate a payments component. You can view payment activity in the order payment summary for each order.
- **[Commerce Order Routing](https://help.salesforce.com/s/articleView?id=commerce.om_impl_order_routing.htm&release=264.0.0&type=5)**  
    Use the Commerce Order Routing flow to manage routing and fulfillment. Order Routing is optional unless your org uses Salesforce Payments. There are two versions of the order routing flow: Connected Commerce Order Routing and Growth Order Routing. Connect Commerce Order Routing can only be used with B2B and D2C Commerce.
- **[Integrate Order Management with B2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.om_impl_storefront_integration.htm&release=264.0.0&type=5)**  
    Set up a connection between B2C Commerce and the Salesforce org where Order Management is configured. This connection lets Order Management receive orders from B2C Commerce.