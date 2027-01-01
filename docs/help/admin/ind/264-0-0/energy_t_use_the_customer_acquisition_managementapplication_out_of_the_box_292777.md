---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecac97e4781a9d8ad7f09d5ccca1b468ceb671241770c2b2626deb36cfcb6ffe
title: Use the Customer Acquisition Management Application Out-of-the-box
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_use_the_customer_acquisition_managementapplication_out_of_the_box_292777.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_use_the_customer_acquisition_managementapplication_out_of_the_box_292777.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27b84ece4317ef3d53c4251eea45a1b6298baff8fe04326e36e8be25250bbc39
description: Customer Acquisition Management application provides a preconfigured reference product model, which comes with sample data for products and pricing. Use the reference product model as is and add your own products and pricing data.
products:
  - Energy and Utilities
release: "264"
---
# Use the Customer Acquisition Management Application Out-of-the-box

Customer Acquisition Management application provides a preconfigured reference product model, which comes with sample data for products and pricing. Use the reference product model as is and add your own products and pricing data.

Before you Begin

- [Understand the Reference Product Model in Customer Acquisition Management for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_understand_the_reference_product_model_in_customer_acquisition_managementfor_energyutilities_289744.htm&release=264.0.0&type=5 "The Customer Acquisition Management application comes preconfigured with a sample product model. This model follows the best practice guidelines for implementing products within the Energy & Utilities Cloud.")
- [Understand the Reference UI for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_understand_the_reference_ui_for_energyutilities_289892.htm&release=264.0.0&type=5 "An Experience Cloud site is a branded digital experience connected to your CRM. Experience Cloud makes it easy to create experiences that engage customers, and empower partners. Customer Acquisition Management comes with a prebuilt configurable experience site, also called reference UI, that provides you with an end-to-end experience of the application.")

To add your products and pricing to the reference product model:

- **[Plan Your Energy & Utilities Products](https://help.salesforce.com/s/articleView?id=ind.energy_t_identify_your_energyutilities_products_292820.htm&release=264.0.0&type=5)**  
    In an Energy & Utilities company, products typically consist of commodity and non-commodity items. Commodity items include services such as electricity, gas, or dual fuels which have associated standing charges and unit rates based on consumption. Non-commodity products are either physical devices, such as solar panels, which have a one-time charge associated with them, or services such as maintenance contracts that have a recurring charge associated with them.
- **[Add Product Specification to the Reference Product Model](https://help.salesforce.com/s/articleView?id=ind.energy_t_add_product_specification_to_the_reference_product_model_292855.htm&release=264.0.0&type=5)**  
    Products are also called a product specifications in Salesforce. A specification can be a single product or a product bundle with multiple child products. All these products are derived from the object types, and therefore inherit all the fields, attributes, and layout structures from the parent object.
- **[Remove Product Specification from the Reference Product Model](https://help.salesforce.com/s/articleView?id=ind.energy_t_remove_product_specification_from_the_reference_product_model_294225.htm&release=264.0.0&type=5)**  
    Each product specification in the reference product catalog is derived from a defined object type and has pricing associated with it. To remove a product, you need to update the calculation matrices.
- **[Modify Existing Product in Reference Product Model](https://help.salesforce.com/s/articleView?id=ind.energy_t_modify_existing_product_in_reference_product_model_294470.htm&release=264.0.0&type=5)**  
    The reference product model is designed with products that are commonly found in the Energy & Utilities market. If any of the existing products in the reference product model closely matches the products that you want to offer to the customer, you can easily modify the existing products to suit your requirements.
- **[Run Maintenance Jobs for Customer Acquisition Manager](https://help.salesforce.com/s/articleView?id=ind.energy_t_run_maintenance_jobs_294902.htm&release=264.0.0&type=5)**  
    When a new product is added or an existing product is modified, run the maintenance jobs to refresh the product hierarchy in the cache.