---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 868e886c582f43a41ca7d610922f3e7844102881408640ca419153a1e47d7b61
title: Set Up Digital Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245a80b2cb9f73c7e06bb4e5baf762210b061c050cfc4500230b40cfcec191ed
description: Define the insurance products that you sell to customers, including their classifications, categories, and attributes. Create customized price adjustment methods and pricing procedures. Define rules that determine how your products behave when they're quoted, sold, and serviced.
products:
  - Insurance
release: "264"
---
# Set Up Digital Insurance

Define the insurance products that you sell to customers, including their classifications, categories, and attributes. Create customized price adjustment methods and pricing procedures. Define rules that determine how your products behave when they're quoted, sold, and serviced.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Insurance Cloud works with Revenue Cloud and Context Service to manage products, context, pricing, configuration, rules, surcharges, and quoting.

A Digital Insurance implementation relies on Revenue Cloud and Context Service. Review these sections as you work through your implementation.

- **[Enable Revenue Settings for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_enable_revenue.htm&release=264.0.0&type=5)**  
    Digital Insurance works with Revenue Cloud to manage products and other tasks. Before you can use Insurance products, pricing, and rules to create quotes and manage policies, you must enable some Revenue Cloud settings.
- **[Set Up Digital Insurance Products](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_products.htm&release=264.0.0&type=5)**  
    Create a product catalog to organize and sell all the insurance products and services that your company offers to customers. Setting up insurance products defines what your company sells and how it’s structured, to help you deliver accurate quotes and a seamless customer experience.
- **[Set Up Digital Insurance Context and Pricing](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_context_pricing.htm&release=264.0.0&type=5)**  
    Insurance pricing, also called rating, turns product selections, risk attributes, and customer data into traceable premiums.
- **[Set Up Product Configurator](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_product_configurator.htm&release=264.0.0&type=5)**  
    Grant users access to the Product Configurator features.
- **[Product Underwriting Rules for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_underwriting_rules.htm&release=264.0.0&type=5)**  
    Decide the criteria for transitioning a quote to a target stage. Define stage definitions and configure stage transitions, and then create underwriting rules to define the transition criteria for those stages. Run automated actions when the underwriting rules succeed or fail.
- **[Product Configuration Rules for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_configuration_rules.htm&release=264.0.0&type=5)**  
    Simplify configuration experience and reduce configuration errors with configuration rules. When you configure products in quotes, product configuration rules make sure that all products have valid attributes and are compatible with other products in the offering.
- **[Product Qualification Rules for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_product_qualification_rules.htm&release=264.0.0&type=5)**  
    Define customer eligibility for products to ensure that users see only specific products in the product catalog. You can qualify or disqualify products on the basis of criteria such as location, account attributes, or age.
- **[Set Up Insurance Surcharges](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_surcharges.htm&release=264.0.0&type=5)**  
    Surcharges are taxes and fees that apply to insurance quotes and policies. Configure surcharges to calculate tax amounts and operational fees, control calculation order with sequencing, and roll up totals to quote line items and quotes.
- **[Set up Insurance Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_quoting.htm&release=264.0.0&type=5)**  
    Before you can start quoting, there are a few setup tasks that you must complete.
- **[Set Up Exclusions and Clauses](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_exclusions.htm&release=264.0.0&type=5)**  
    To set up exclusions and clauses you use Constraint Builder to update the constraint model that defines the insurance product. From that model, you generate content text that you use to create specific clauses that can be automatically or manually added to quotes.
- **[Constraint Rules Engine Adoption for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator.htm&release=264.0.0&type=5)**  
    Adopt Constraint Rules Engine (CRE) for insurance quoting to validate complex product configurations with constraint-based logic. This feature is in beta and supports deeply nested bundles, cross-product dependencies, and multi-instance insurance scenarios. CRE ensures accurate quoting by preventing invalid selections while you transition from Business Rules Engine to a constraint-driven model.