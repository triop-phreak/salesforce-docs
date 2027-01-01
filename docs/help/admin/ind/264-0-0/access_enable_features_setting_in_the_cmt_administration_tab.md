---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86da2215dbc61a26d68b5dacad24d8ef3dbe8cad28faa964e3c2c6666ec29512
title: Enable Features Setting in the CMT Administration Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/access_enable_features_setting_in_the_cmt_administration_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.access_enable_features_setting_in_the_cmt_administration_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e373429f61395b994f40a3c230a4d32d124c725b69f8ca32d0ab8d297347c4e
description: Use Enable Features to activate or deactivate modular functionality like CPQ engines and pricing logic. Also, the setting lets you safely opt in to new release capabilities and behavioral overrides, preventing package updates from unexpectedly disrupting your existing customizations.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Features Setting in the CMT Administration Tab

Use Enable Features to activate or deactivate modular functionality like CPQ engines and pricing logic. Also, the setting lets you safely opt in to new release capabilities and behavioral overrides, preventing package updates from unexpectedly disrupting your existing customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

Here are the different settings for the Enable Feature setting:

- Standard Salesforce libraries and cache with the CPQ Cart-Based APIs: Use cart-based APIs to access and manipulate quote, order, and cart data in the Industries CPQ cart. Enable these APIs to improve performance. Leverage standard Salesforce objects for better efficiency. for more details, see [Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/std-cart-get-started.htm).
- Standard Digital Commerce APIs: Standard Digital Commerce improves the performance and scalability of the existing Digital Commerce APIs. For more details, [Standard Digital Commerce](https://developer.salesforce.com/docs/industries/cme/guide/comms-standard-digital-commerce.htm).
- Cost and Margin: Enable the cost and margin feature on the existing quotes, opportunities, and orders. For more details, see [Defining Costs and Margin](https://help.salesforce.com/s/articleView?id=ind.comms_defining_cost_and_margins.htm&language=en_US).
- Usage Pricing: Enable usage pricing and configure the pricing element for charges and costs. For more details, see [Configure Usage Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_configure_usage_pricing.htm&language=en_US).
- Future Dated Order Queue: Create a Future-Dated Order (FDO) to create an order today but provision it in the future. For more details, see [Future Dated Orders for CPQ Queuing](https://help.salesforce.com/s/articleView?id=ind.comms_future_dated_orders_and_order_queuing_in_cpq&language=en_US).
- V2 Attribute Model: For more details on this model, refer to [Attribute Model Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_model_upgrade.htm&language=en_US).
- EPC Project: Manage the lifecycle status of EPC Projects, move changes within EPC Projects, review the changes in a Project, remove changes from a Project, change Project owners, and remove projects. For more details, see [EPC Project Management](https://help.salesforce.com/s/articleView?id=ind.comms_epc_project_management.htm&language=en_US).
- Salesforce Pricing: Enable the setting to use Salesforce Pricing Feature. For more details, see [Princing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_pricing_designer.htm&language=en_US).
- Versioning: Create and configure a product, Vlocity picklist, or Vlocity object type to track any changes. For more details, see [Product Versioning](https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_3.htm&language=en_US).
- Multilanguage Catalog Support: Multilanguage support for Product Catalog enables CPQ to render information in various languages. For more details, see [Running Multilanguage Support Jobs](https://help.salesforce.com/s/articleView?id=ind.comms_running_multilanguage_support_jobs.htm&language=en_US).
- Loyalty: Define loyalty credits as a payment method that enables customers to use points or loyalty awards to purchase products. For more details, see [Loyalty Pricing for industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_loyalty_pricing_for_industries_cpq.htm&language=en_US).
- LWC CPQ (Pilot): The new Lightning Web Components (LWC) interface offers improved usability and performance for Industries Configure, Price, and Quote. For more details, see [Industries CPQ in LWC](https://help.salesforce.com/s/articleView?id=ind.comms_t_industries_cpq_in_lwc_176340.htm&language=en_US).
- CME DRO Interop: Boost Dynamic Revenue Orchestrator (DRO) with powerful new tools and interfaces. For more details, see [Dynamic Revenue Orchestrator Integration in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.dynamic_revenue_orchestrator_integration_in_industries_cpq.htm&language=en_US).

- **[Enable Mixed Mode for Standard Cart APIs](https://help.salesforce.com/s/articleView?id=ind.cme_enable_mixed_mode_for_standard_cart_apis.htm&release=264.0.0&type=5)**  
    Use the Mixed Mode setting to selectively enable high-performance Standard APIs for specific functions. Keep complex, custom workflows in Classic mode. Accelerate adoption with lower risk. Based on high user usage, we've grouped the three most popular Cart APIs such as getCartsProducts, getCartsItems, and getCartsItemsById together.