---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb9a72969059d2de452fdceca23b0b1653bf920d8ab9c88bb21caab782e464f9
title: Set Up Quotes and Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_setup_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60ad5589aa487710f3a0f208026acad5ba43c409f18b3340627b96b34fea50f6
description: Configure quoting and pricing for Life Sciences Cloud, including pricing recipes, sales transaction types, product catalogs, and quote locking and approval workflows. Complete this setup before your field reps create quoted orders during pharmacy and healthcare provider visits.
products:
  - Life Sciences
release: "264"
---
# Set Up Quotes and Pricing

Configure quoting and pricing for Life Sciences Cloud, including pricing recipes, sales transaction types, product catalogs, and quote locking and approval workflows. Complete this setup before your field reps create quoted orders during pharmacy and healthcare provider visits.

Quoting and pricing setup has three layers: turning on the feature and granting access, configuring how prices and discounts are calculated, and controlling what products and discounts your field reps see. Most orgs complete these steps in order, but you can revisit any layer independently as your business requirements change.

Start here.

Turn on Order Management and grant the required licenses, permission sets, and object access before configuring anything else. See [Turn On Order Management](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_om_basics.htm&release=264.0.0&type=5 "Give your field users what they need to capture quoted orders, apply pricing and discounts, and route approvals, online or offline. Turning on Order Management for Life Sciences Cloud activates Revenue Cloud, Quotes, Salesforce Pricing, Price Waterfall, and other supporting features. Your field users' work syncs automatically when they reconnect.") and [Get Your Org Ready for Quote and Pricing Users](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_get_org_ready_users.htm&release=264.0.0&type=5 "After you turn on Order Management, grant your quote and pricing users the access they need to work. Create custom user profiles, assign permission sets, and configure object-level, field-level, and sharing access so field reps and sales managers can view and edit quotes, pricing data, and related records without permission errors.").

Configure pricing.

Set up the pricing recipe, pricing procedure, and sales transaction type that determine how your field reps' quotes get priced, including volume discounts, manual discounts, and condition-based pricing. See [Create a Pricing Recipe](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_pricing_recipe.htm&release=264.0.0&type=5 "A pricing recipe helps you create and manage detailed pricing strategies."), [Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_procedures.htm&release=264.0.0&type=5 "Pricing procedures helps you implement dynamic pricing rules and efficiently calculate a product's final net price—acting as the core engine for pricing calculations. Define the sequence of pricing steps that are performed during price calculation. They specify which pricing elements to apply, and in what order."), and [Create a Sales Transaction Type](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_sales_transaction_type.htm&release=264.0.0&type=5 "Sales transaction type controls which pricing procedure is applied when pricing for a quoted order is calculated. During pricing calculation, the pricing procedure defined in the Sales Transaction Type record gets priority over the one selected in the admin console. When a field rep creates a quoted order from their iPad, Salesforce autopopulates the sales transaction type on the quote. This makes sure that the quote uses the correct pricing procedure without manual input from a field rep.").

Control the product catalog.

Decide which products your field reps can add to a quote, based on territory and account. See [Make Products Available in Catalogs](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_make_products_available.htm&release=264.0.0&type=5 "Control which products your field reps can see and add to a quoted order. Show products based on field reps' territory and account. Set up product availability after your product catalog and territories already exist, because product visibility depends on both.").

Set up quote documents and approvals.

Configure the quote PDF template, electronic signature capture, header-level discounts, price waterfall visibility, and the multi-stage approval process that locks a quote after your field reps submit it. See [Create a Quote Document Template](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote_document_template.htm&release=264.0.0&type=5 "Add a digital signature component to your quote document template so field reps can capture a customer's signature at the point of sale."), [Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_price_waterfall.htm&release=264.0.0&type=5 "Price Waterfall shows a step-by-step breakdown of every pricing operation applied to a quote line item—list price, discretionary discounts, automated discounts, and net price."), and [Quote Locking and Unlocking](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_quote_locking_unlocking.htm&release=264.0.0&type=5 "Configure multi-stage approval workflows that lock a quoted order when your field reps submit it, and route unlock requests through manager approval.").

Complete mobile configuration.

Use the Admin Console to control product views, priority products, disclaimers, and mobile layout without changing metadata. See [Quotes and Pricing Admin Console Configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_admin_console_configurations.htm&release=264.0.0&type=5 "Help your field reps quickly find recommended products when creating quoted orders, and make sure that the appropriate pricing logic gets applied when field reps create quoted orders.").

- **[Turn On Order Management](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_om_basics.htm&release=264.0.0&type=5)**  
    Give your field users what they need to capture quoted orders, apply pricing and discounts, and route approvals, online or offline. Turning on Order Management for Life Sciences Cloud activates Revenue Cloud, Quotes, Salesforce Pricing, Price Waterfall, and other supporting features. Your field users' work syncs automatically when they reconnect.
- **[Get Your Org Ready for Quote and Pricing Users](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_get_org_ready_users.htm&release=264.0.0&type=5)**  
    After you turn on Order Management, grant your quote and pricing users the access they need to work. Create custom user profiles, assign permission sets, and configure object-level, field-level, and sharing access so field reps and sales managers can view and edit quotes, pricing data, and related records without permission errors.
- **[Personalize User Experience](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_personalize_user_experience.htm&release=264.0.0&type=5)**  
    To create an intuitive field rep experience, customize Order Management's visual elements and actions.
- **[Extend Sales Transaction Context](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_extend_sales_transaction_context.htm&release=264.0.0&type=5)**  
    Configure your account and product data so that pricing engines and APIs retrieve accurate information quickly.
- **[Set Up Multiple Currencies](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_multiple_currencies.htm&release=264.0.0&type=5)**  
    Turn on multiple currencies so you can price and quote in more than one currency.
- **[Create a Pricing Recipe](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_pricing_recipe.htm&release=264.0.0&type=5)**  
    A pricing recipe helps you create and manage detailed pricing strategies.
- **[Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_procedures.htm&release=264.0.0&type=5)**  
    Pricing procedures helps you implement dynamic pricing rules and efficiently calculate a product's final net price—acting as the core engine for pricing calculations. Define the sequence of pricing steps that are performed during price calculation. They specify which pricing elements to apply, and in what order.
- **[Create a Sales Transaction Type](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_sales_transaction_type.htm&release=264.0.0&type=5)**  
    Sales transaction type controls which pricing procedure is applied when pricing for a quoted order is calculated. During pricing calculation, the pricing procedure defined in the Sales Transaction Type record gets priority over the one selected in the admin console. When a field rep creates a quoted order from their iPad, Salesforce autopopulates the sales transaction type on the quote. This makes sure that the quote uses the correct pricing procedure without manual input from a field rep.
- **[Order Management Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_flows.htm&release=264.0.0&type=5)**  
    Life Sciences Cloud includes pre-built flows that validate quote data, share quotes with territories, and control which products your field reps can add to a quoted order. Customize and activate each flow to match your order capture process.
- **[Make Products Available in Catalogs](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_make_products_available.htm&release=264.0.0&type=5)**  
    Control which products your field reps can see and add to a quoted order. Show products based on field reps' territory and account. Set up product availability after your product catalog and territories already exist, because product visibility depends on both.
- **[Quote Order PDFs](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_quote_document_pdfs.htm&release=264.0.0&type=5)**  
    Configure a PDF template to generate PDFs after creating a quoted order. You can generate PDFs from the web and iPads. However, you can view and edit PDFs only from the web.
- **[Turn On Header Adjustments for Quotes](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_turn_on_header_adjustments.htm&release=264.0.0&type=5)**  
    Field reps can apply discounts or total overrides across an entire quote and automatically distribute the amounts across line items.
- **[Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_price_waterfall.htm&release=264.0.0&type=5)**  
    Price Waterfall shows a step-by-step breakdown of every pricing operation applied to a quote line item—list price, discretionary discounts, automated discounts, and net price.
- **[Quoted Order Sharing by Territory](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_quote_sharing_territory.htm&release=264.0.0&type=5)**  
    Configure territory-based quote sharing for field reps to automatically gain visibility into all previous quoted orders for accounts in their territory.
- **[Quote Locking and Unlocking](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_quote_locking_unlocking.htm&release=264.0.0&type=5)**  
    Configure multi-stage approval workflows that lock a quoted order when your field reps submit it, and route unlock requests through manager approval.
- **[Quotes and Pricing Admin Console Configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_admin_console_configurations.htm&release=264.0.0&type=5)**  
    Help your field reps quickly find recommended products when creating quoted orders, and make sure that the appropriate pricing logic gets applied when field reps create quoted orders.
- **[Mobile App Configuration for Quotes and Pricing](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_mobile_app_configuration.htm&release=264.0.0&type=5)**  
    Set up object metadata cache configurations for quotes and pricing objects your mobile app needs for online and offline access.