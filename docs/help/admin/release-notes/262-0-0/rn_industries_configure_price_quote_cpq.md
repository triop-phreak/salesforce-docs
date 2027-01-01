---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f50daec3015038f68058c26624b18847e8f2905e76c8cbe5743534ee5bf9bfd
title: Industries Configure, Price, Quote (CPQ)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_industries_configure_price_quote_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_industries_configure_price_quote_cpq.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb9ea3cf600b6e1218d46c8fed3a1c0953f9a212c137863e81246b5b5a0f60c4
description: Minimize migration risks and boost system speed with flexible processing styles for complex checkouts. Speed up the sales cycle by providing customers with only the most relevant, purchasable products based on their unique criteria. Prevent system crashes and process large orders reliably by reducing the data load during large transactions.
products:
  - Cross Cloud
release: "262"
---
# Industries Configure, Price, Quote (CPQ)

Minimize migration risks and boost system speed with flexible processing styles for complex checkouts. Speed up the sales cycle by providing customers with only the most relevant, purchasable products based on their unique criteria. Prevent system crashes and process large orders reliably by reducing the data load during large transactions.

- **[Manage Standard Cart API Migration with Mixed Mode Control](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_manage_standard_cart_api_migration_with_mixed_mode_control.htm&release=262.0.0&type=5)**  
    Provide an elevated user experience by switching between Standard and Classic ‌modes during high-performance API browsing operations. This update applies to the Get Cart Items, Get Cart Items by IDs, and Get Cart Products APIs. This implementation reduces migration risks and allows a phased approach to improve system performance. Also, this granular control retains the Classic mode for customized checkout processes.
- **[Refine Product Discovery with the Availability and Eligibility Interfaces](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_refine_product_discovery_with_the_availability_and_eligibility_interfaces.htm&release=262.0.0&type=5)**  
    Provide an effortless browsing experience to the users and sales reps. Streamline the product discovery process by utilizing the integrated Availability and Eligibility interfaces within the Get List of Products API. The Availability interface filters out products unavailable for delivery, based on geographic or physical aspects. The Eligibility interface checks if you qualify to purchase products based on specific data and business rules. Sales reps can use this two-step dynamic process to identify the most relevant promotions and expedite the checkout process.
- **[Load Large Carts Efficiently with API Trim Mode](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_load_large_carts_efficiently_with_api_trim_mode.htm&release=262.0.0&type=5)**  
    Enhance large-cart data processing with the updated GetCartItems API, featuring in the API Trim Mode. You can conveniently choose the desired fields to show in the orders, quotes, or opportunities. By reducing metadata and simplifying pricing logs, the new Get Cart Items API optimizes memory and CPU usage to prevent heap size failures, so even massive cart payloads can process reliably. Sales reps get an effective experience while interacting with large-scale bundles and complex configurations.
- **[Improve Scalability and Support for Large Promotions in the Compile Pricing](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_improve_scalability_and_support_for_large_promotions_in_the_compile_pricing.htm&release=262.0.0&type=5)**  
    Optimize heap consumption while you compile pricing for promotions containing large bundles and complex configurations. A new cached API response record facilitates a more efficient product data query by representing the compiled offer product hierarchy. Sales reps can now work more effectively with promotion products containing up to 15 line items, ensuring high performance even during intricate configuration tasks.
- **[Automate Product Removal Within Multi-Product Bundles](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_automate_product_removal_within_multi_product_bundles.htm&release=262.0.0&type=5)**  
    Keep your quotes and orders accurate by automatically deleting dependent products only within their specific bundle context. Sales reps can update an item with the new rule, which identifies the unique line item to remove, rather than clearing similar products from the cart. This update eliminates configuration inconsistencies and reduces the need for complex custom logic.
- **[Save and Reuse Cart Configurations with Templates](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_save_and_reuse_cart_configurations_with_templates.htm&release=262.0.0&type=5)**  
    Expand quote or order accuracy by using preconfigured and approved configuration templates from the existing carts. The templates are Get, Search, Apply, Save, and Delete. These templates store specific product hierarchies, attributes, and price adjustments to ensure consistent configurations. Manual bundle configuration causes inconsistent pricing and slows the sales cycle. Templates capture expert best practices to streamline onboarding and scale operations effectively. Sales reps can quickly populate new quotes and orders, cutting down on repetitive manual data entry.
- **[Automate Complex Quote and Order Recreations That Use Precision Deep Cloning](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_automate_complex_quote_recreations_using_deep_clone_apis.htm&release=262.0.0&type=5)**  
    Replicate enterprise, multi-site, and single-site quotes and orders by using an invocable API to eliminate manual rebuilding of complex deal structures. Empower your admins and sales reps to perform deep clones that preserve all line items, pricing overrides, and hierarchical relationships without using a user interface. Leverage our high-scale Apex logic through two distinct interfaces: use the Remote Action for custom Integration Procedures and Omniscripts, or use the Invocable APIs to power automated Flows and agent actions for Agentforce.
- **[New and Changed Objects in CME Managed Package](https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_cme_managed_package_objects.htm&release=262.0.0&type=5)**  
    Do more with the new CME Managed Package custom objects.