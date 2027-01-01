---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 681b8881ad2ca70a39695eb3216da92ab5e0b712b9e5ba0b6b5cd5e82d2a64c7
title: Plan Your Energy & Utilities Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_identify_your_energyutilities_products_292820.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_identify_your_energyutilities_products_292820.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84cc7bb4eb0cb912d96e127adb8e9d69ad2557bcc8f6471ecf6b59287f7edef8
description: In an Energy & Utilities company, products typically consist of commodity and non-commodity items. Commodity items include services such as electricity, gas, or dual fuels which have associated standing charges and unit rates based on consumption. Non-commodity products are either physical devices, such as solar panels, which have a one-time charge associated with them, or services such as maintenance contracts that have a recurring charge associated with them.
products:
  - Energy and Utilities
release: "264"
---
# Plan Your Energy & Utilities Products

In an Energy & Utilities company, products typically consist of commodity and non-commodity items. Commodity items include services such as electricity, gas, or dual fuels which have associated standing charges and unit rates based on consumption. Non-commodity products are either physical devices, such as solar panels, which have a one-time charge associated with them, or services such as maintenance contracts that have a recurring charge associated with them.

The reference product model is designed keeping in view the needs of the Energy & Utilities industry. It includes product specifications commonly available in the current Energy and Utilities market. Before you start identifying the offered products for your utility company, understand the structure of the reference product catalog model and the product specifications that come preconfigured. This will help you to identify the components in the catalog model which you can reuse.

Identify this information about the products offered by your utility company:

- The commodity products offered.
- The cost components associated with the commodity products such as standing charges and unit rates.
- The factors used to determine the cost components of the offered services. These factors may include the distribution region, meter type, payment method, and so on. These factors form the attributes associated with the product.
- Any non-commodity products offered.
- The cost component associated with non-commodity products such as one-time charges, or monthly recurring.

## Map Products to Reference Product Model

Map your offered products to the product specifications in the reference product model.

- Identify your products that align with or are the same as the products in the reference product model. For example, you may have a product called Green Future, and its specification aligns with Green Energy in the reference product model. In this case, you can simply rename Green Energy to Green Future.
- Identify the product specifications in the reference product model that you don't need and delete them. For example, if you do not offer any product that matches Prepaid Electricity, you can delete Prepaid Electricity from the reference product model.
- Identify the products that don't align with any product specifications in the reference product model, and add them. For example, you have a product Home Electricity Saver which does not match with any of the available product specifications in the product model. You can add a new product Home Electricity Saver and configure its pricing in the product model.

For each of these scenarios, understand the steps involved in customizing the application. See [Add Product Specification to the Reference Product Model](https://help.salesforce.com/s/articleView?id=ind.energy_t_add_product_specification_to_the_reference_product_model_292855.htm&release=264.0.0&type=5 "Products are also called a product specifications in Salesforce. A specification can be a single product or a product bundle with multiple child products. All these products are derived from the object types, and therefore inherit all the fields, attributes, and layout structures from the parent object.").