---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13111169af3691636f43287cf21895ea78d3a6368e77f989c26ed7790c58db18
title: Working with Product Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_creating_product_classes_606568.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_creating_product_classes_606568.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 516582a69123049acc1da2d69dc11c3275fe5e19bb1a1b7dec82d11a30252a6f
description: Product classes act as templates for product models. After you create a product class, create products based on the class. These products inherit all the attributes, coverages, insured items, insured parties, rating facts, and rules from the product class. If you offer several variations of an insurance product, product classes can help you create those product models much more quickly.
products:
  - Insurance
release: "264"
---
# Working with Product Classes

Product classes act as templates for product models. After you create a product class, create products based on the class. These products inherit all the attributes, coverages, insured items, insured parties, rating facts, and rules from the product class. If you offer several variations of an insurance product, product classes can help you create those product models much more quickly.

SEE ALSO

[Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.")

[Insurance Product Inheritance](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_inheritance_604117.htm&release=264.0.0&type=5 "Insurance product modeling includes two levels of inheritance: child spec inheritance and product class inheritance. By using inheritance, you can cut down the amount of time you spend individually creating every product model in your product catalog.")

[Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5 "Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.")

- **[Create a Product Class](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_a_product_class_606576.htm&release=264.0.0&type=5)**  
    Create a product class to use as a template for product models.
- **[Clone a Product Class](https://help.salesforce.com/s/articleView?id=ind.insurance_cloning_a_product_class_606673.htm&release=264.0.0&type=5)**  
    If you plan to create multiple product classes with many similar details, child specs, rules, or attributes, save time by cloning the first one you create. Then edit the cloned product classes as needed.