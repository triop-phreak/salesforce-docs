---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d4a747350b3a5357ad6fa07762a558d38c1a3ad38378e2907ba78fb6dab3d8
title: Root Product Specs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_root_product_specs_605705.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_root_product_specs_605705.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0c0738589d3ca6d6850e714eab4ad5bbd5a2f61c91c3c22db32bd7bd66b1567
description: Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.
products:
  - Insurance
release: "264"
---
# Root Product Specs

Root product specs act as the product models that Vlocity uses at runtime to generate quotes and policies.

Before You Begin

Wait! Before you put together a root product spec, complete these tasks:

- Create attribute categories and product attributes. See [Product Attributes in Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_product_attributes_in_product_specs.htm&release=264.0.0&type=5 "Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.").
- Create child specs. See [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").
- Create product classes if you plan to use them. See [Working with Product Classes](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_product_classes_606568.htm&release=264.0.0&type=5 "Product classes act as templates for product models. After you create a product class, create products based on the class. These products inherit all the attributes, coverages, insured items, insured parties, rating facts, and rules from the product class. If you offer several variations of an insurance product, product classes can help you create those product models much more quickly.").

- **[Create a Root Product Spec from Scratch](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_root_product_spec_from_scratch_605766.htm&release=264.0.0&type=5)**  
    When you create a root product spec from scratch, you start with a blank slate instead of creating a product model based on a product class or cloning an existing root product spec.
- **[Set Up a Multi-Instance Hierarchy](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_a_multi_instance_hierarchy_606260.htm&release=264.0.0&type=5)**  
    When you create a multi-instance product model, you work with coverage specs, insured item specs, and insured party specs a little bit differently.
- **[Create a Product Model Based on a Product Class](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_product_model_based_on_a_product_class_606311.htm&release=264.0.0&type=5)**  
    You can use a product class to create products faster and more easily. Product classes already contain specific coverages, insured items, insured parties, rating facts, root product attributes, and rules. After you set up product classes, you can use them as templates for root product specs.
- **[Clone Products](https://help.salesforce.com/s/articleView?id=ind.insurance_clone_products_606465.htm&release=264.0.0&type=5)**  
    If you need to create a bunch of similar product models that contain many of the same child specs and attributes and rules, it's much quicker to clone and modify a product than it is to model each one from scratch.