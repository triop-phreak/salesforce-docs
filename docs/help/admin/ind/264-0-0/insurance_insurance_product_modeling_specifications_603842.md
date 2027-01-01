---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5376a2a79d35906c2f2e542743bf17c575104ae902bfde5ab406d489688c98a2
title: Insurance Product Modeling Specifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_product_modeling_specifications_603842.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_modeling_specifications_603842.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f6f213913dc3e83233150a1ee77d8bda5dc444a855eb2c8c4ef6227acdcc3c8
description: Specifications are the basic blocks that build an insurance product model. We call them specs for short.
products:
  - Insurance
release: "264"
---
# Insurance Product Modeling Specifications

Specifications are the basic blocks that build an insurance product model. We call them specs for short.

Each spec is also a record type of the Salesforce Product object.

- Root product spec
    
    The top-level spec that defines a whole insurance or health product. It includes one or more of the other kinds of specs.
    
    Record type = Product
- Insured item spec
    
    The spec that models a piece of property that a product will insure. Some examples of insured items include vehicles, boats, and homes.
    
    Record type = Insured Item Spec
    
    Not all insurance and health product models include insured items. For example, health product models almost always don't have insured items.
    
    An insured item spec can be a child of a root product spec. It can also be a child of another insured item spec (making it a grandchild).
- Insured party spec
    
    The spec that models a person that a product will insure.
    
    Record type = Insured Party Spec
    
    Not all insurance and health products include insured party specs. Auto insurance products and life insurance products typically include insured party specs. Business insurance products typically don't have insured party specs.
    
    An insured party spec can be a child of a root product spec. It can also be a child of an insured item spec (making it a grandchild).
- Coverage spec
    
    The spec that models a coverage provided as part of an insurance or health product. A typical auto insurance coverage is Collision. A typical health coverage is Office Visit.
    
    Record type = Coverage Spec
    
    Insurance and health products almost all include at least one coverage spec.
- Rating fact spec
    
    A spec that contains attributes used to rate an insurance or health product. The attributes in a rating fact spec are data needed to rate a product but aren't stored with the product. Rating fact spec data is often pulled from other records in Insurance, such as a Claim or Census record, or from third-party systems.
    
    Record type = Rating Fact Spec

## Product Classes

Product class specs act as templates for product models. You can create product classes that contain most of the specs and rules a group of products will have.

A product class can contain coverages, insured items, insured parties, rating facts, eligibility rules, underwriting (workflow) rules, and details. Most of these will be inherited by all product models that you created based on this class.

Record type = Class

To learn a lot more about how to use product classes, see [Working with Product Classes](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_product_classes_606568.htm&release=264.0.0&type=5 "Product classes act as templates for product models. After you create a product class, create products based on the class. These products inherit all the attributes, coverages, insured items, insured parties, rating facts, and rules from the product class. If you offer several variations of an insurance product, product classes can help you create those product models much more quickly.").

## Inheritance

Inheritance works at two levels in Insurance product models:

- Product models inherit configuration from product classes
- Coverages, insured items, insured parties, and rating facts on root products inherit configuration from their corresponding specs

To learn much more about how inheritance works, see [Insurance Product Inheritance](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_inheritance_604117.htm&release=264.0.0&type=5 "Insurance product modeling includes two levels of inheritance: child spec inheritance and product class inheritance. By using inheritance, you can cut down the amount of time you spend individually creating every product model in your product catalog.").

## Single Instance and Multi-Instance Product Models

How you model any given insurance or health product depends on how you rate, quote, and sell that product, how your users buy that product, how data flows from the product model to the quote and the policy, and how claims data is handled and processed. Use the single instance product model for insurance products that have only one instance of any given insured item or insured party. Use the multi-instance product model for insurance products that can have more than one instance of their insured items or insured parties.

- **[Single Instance Products](https://help.salesforce.com/s/articleView?id=ind.insurance_single_instance_products_603913.htm&release=264.0.0&type=5)**  
    A single instance insurance product model describes an insurance product that has only one instance of any given insured item (or insured party). For example, at runtime, a simple renter's insurance product allows only one instance of an insured item.
- **[Multi-Instance Products](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_instance_products_603934.htm&release=264.0.0&type=5)**  
    A multi-instance insurance product model describes an insurance product that can have more than one instance of its insured items (or insured parties). Each insured item (or insured party) can also have its own set of coverage selections and attribute values.