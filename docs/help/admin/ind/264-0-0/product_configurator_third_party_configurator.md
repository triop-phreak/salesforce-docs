---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbdcd0aaebc31e33a2756bef8e53ea956311545392b16e914b1cf7659b32dd27
title: Third-Party Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 665eeb2475b14485f4dacdf2b812da7129c2cf5b5b11ea9a9ecc93c9fb262658
description: Revenue Cloud provides extensibility options to third-party users seeking to build integrations with the Revenue Cloud product. Revenue Cloud supports various third-party use cases. The support includes replacing the first-party configurator with the third-party configurator, integrating third-party UI components into the first-party configurator, and creating custom configurator UI using headless configurator APIs.
products:
  - Revenue Cloud
release: "264"
---
# Third-Party Configurator

Revenue Cloud provides extensibility options to third-party users seeking to build integrations with the Revenue Cloud product. Revenue Cloud supports various third-party use cases. The support includes replacing the first-party configurator with the third-party configurator, integrating third-party UI components into the first-party configurator, and creating custom configurator UI using headless configurator APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Product catalog admin uses the product configuration flows to link different configurators (first-party or third-party) to specific products and product classifications. By integrating third-party configurators, the product catalog admins can determine the appropriate configurator for each product, whether it's a first-party or a specialized third-party configurator. The product catalog admin can set the third-party configurator as the default configurator for all the products.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Within the same organization, a Product Catalog admin can make these assignments:

- Assign the Laptop Pro Bundle product to use the ABC third-party configurator.
- Assign the Excavator 3000 product to use the xyz third-party three-dimensional configurator.
- Set all products in the Cellphone product classification to use a customized lightning flow configurator, based on the standard Revenue Cloud configurator components.
- All other products to use the first-party configurator.

- **[Create a Third-Party Configurator UI Component](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_create.htm&release=264.0.0&type=5)**  
    Create a Lighting web component (LWC) to use as a custom third-party configurator UI component and add the custom component to the product configuration flow.
- **[Third-Party Configurator UI Component Files](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_files.htm&release=264.0.0&type=5)**  
    A Lightning web component that renders UI must include an HTML file, a JavaScript file, and a metadata configuration file.
- **[Third-Party Configurator Lightning Flows](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_lightning_flows.htm&release=264.0.0&type=5)**  
    Third-party users can build a third-party configurator as a replacement to the first-party configurator using the screen-based lightning flows. The screen-based lightning flow is either included in the managed package or custom built in the org.
- **[Third-Party Configurator UI Component Integration into First-Party Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_integrate_third_party_configurator_ui_components_into_first_party_configurator.htm&release=264.0.0&type=5)**  
    As a third-party user, apart from replacing the first-party configurator, you can also create a custom Lightning Flow UI configurator component and integrate the UI component to the first-party configurator UI. This approach provides a functional enhancement to the existing first-party configurator UI.
- **[Custom Configurator Development with First-Party Configurator APIs](https://help.salesforce.com/s/articleView?id=ind.product_configurator_build_custom_configurator_using_first_party_configurator_api.htm&release=264.0.0&type=5)**  
    Build a custom configurator UI that uses the same configuration logic as the first-party configurator. Call the Product Configurator Business APIs from your own front-end application to configure products, run rules, get prices, and save configurations.
- **[Use Third-Party Configurator for Specific Products or Classifications](https://help.salesforce.com/s/articleView?id=ind.product_configurator_use_third_party_configurator_for_specific_products_or_classifications.htm&release=264.0.0&type=5)**  
    Configure product or classifications by using the third-party configurator instead of the default configurator.
- **[Use Place Sales Transaction API for Data Transfer](https://help.salesforce.com/s/articleView?id=ind.product_configurator_place_quote_api_for_data_transfer.htm&release=264.0.0&type=5)**  
    Transfer data from a custom configurator to a quote or order in Revenue Cloud by using the Place Sales Transaction API. Choose whether the API runs the first-party configurator logic, such as configuration rules and product catalog validation, when it creates or updates the quote or order.
- **[Data Types for Configurator User Interface](https://help.salesforce.com/s/articleView?id=ind.product_configurator_data_types_for_configurator_user_interface.htm&release=264.0.0&type=5)**  
    The Apex classes contain data accessible through the user interface. The Configurator’s Data Manager acts as the primary user interface component that exports data to other components. As a third-party user you can pass the data into your own user interface component without the need for separate queries to fetch data.