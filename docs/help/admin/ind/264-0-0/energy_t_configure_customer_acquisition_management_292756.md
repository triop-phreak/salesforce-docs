---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f0d377a4fc2900be035d03393ed41ead5040cc27422715d1c71db60079e5f1b
title: Configure Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_configure_customer_acquisition_management_292756.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_configure_customer_acquisition_management_292756.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe175420b459e6d25fc0de6d597b48aec7290becb81edb5a0680b1a0d293f83
description: Customer Acquisition Management comes configured by default with a reference product model you can use to explore how the app works. Learn how to implement your own product model and customize the Customer Acquisition Management application.
products:
  - Energy and Utilities
release: "264"
---
# Configure Customer Acquisition Management

Customer Acquisition Management comes configured by default with a reference product model you can use to explore how the app works. Learn how to implement your own product model and customize the Customer Acquisition Management application.

You can use Customer Acquisition Management out-of-the-box, with minimal changes, or you can customize it extensively. You can create your own product catalog, design your own custom UI, and add your own pricing logic. However, these changes require extensive configuration changes and expertise. In this case, Salesforce recommends working with a implementation partner.

- **[Use the Customer Acquisition Management Application Out-of-the-box](https://help.salesforce.com/s/articleView?id=ind.energy_t_use_the_customer_acquisition_managementapplication_out_of_the_box_292777.htm&release=264.0.0&type=5)**  
    Customer Acquisition Management application provides a preconfigured reference product model, which comes with sample data for products and pricing. Use the reference product model as is and add your own products and pricing data.
- **[Change the Look and Feel of the Reference UI for Customer Acquisition Management](https://help.salesforce.com/s/articleView?id=ind.energy_t_change_the_look_and_feel_of_the_reference_ui_294984.htm&release=264.0.0&type=5)**  
    Customize the reference UI in your org to make it aligned with your company theme. You can change the logos, templates, static text, and so on, which makes it native to your company brand experience.
- **[Add Product Attributes to a Reference Product Model for Customer Acquisition Management](https://help.salesforce.com/s/articleView?id=ind.energy_t_add_new_product_attributes_to_a_reference_product_model_for_energy_andutilities_295159.htm&release=264.0.0&type=5)**  
    Each Energy & Utilities company has its own set of attributes associated with offered products. These attributes are used to determine different pricing values for the customers based on their inputs. The reference product model uses the Distribution Region attribute to determine the associated pricing. The customer specifies the location where they reside, and the application retrieves and displays the products with pricing applicable for that location
- **[Extend the Eligibility Criteria for Customer Acquisition Management](https://help.salesforce.com/s/articleView?id=ind.energy_t_extend_the_eligibility_criteria_for_energy_and_utilities_296113.htm&release=264.0.0&type=5)**  
    Eligibility criteria are generally used to identify if the customer is qualified or potentially interested to enroll for certain products or services. The Customer Acquisition Management application uses the meter type owned by the customer as a criterion for filtering the products and services the customer is eligible for.