---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cd720f0d6588bc7abe1d5c974e57769cca8ea22dfc82eb4e62a9174800df7d7
title: Product Attributes in Product Specs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_attributes_in_product_specs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_attributes_in_product_specs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fb85e2838094916fee7cdbcf9083a94a430b68d081ace121c58905c3fc335e9
description: Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.
products:
  - Insurance
release: "264"
---
# Product Attributes in Product Specs

Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.

For example, a car's make, model, and year are three things that define a car as an insured item and affect the rating of an auto insurance policy. So autoMake, autoModel, and autoYear can be attributes used in any auto insurance product.

In health and life insurance, the rating is impacted by the age, gender, and marital status of the person being insured. So personAge, personGender, and maritalStatus can be attributes used by health and life insurance plans/products.

- **[Attributes in Context](https://help.salesforce.com/s/articleView?id=ind.insurance_attributes_in_context_604402.htm&release=264.0.0&type=5)**  
    Insurance products and health plans you sell are made up of collections of attributes. Coverage specs, insured item specs, insured party specs, and rating fact specs are all comprised of lists of attributes. Attributes also attach to root product specs. Vlocity uses the values of attributes that users input to rate out insurance products and health plans.
- **[Create Attribute Categories](https://help.salesforce.com/s/articleView?id=ind.insurance_create_attribute_categories_604608.htm&release=264.0.0&type=5)**  
    Attribute categories make it easy for users to find and use the right attributes when they create product specs.
- **[Create Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_create_attributes_604671.htm&release=264.0.0&type=5)**  
    Product attributes define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy.
- **[Create Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_create_power_attributes_604759.htm&release=264.0.0&type=5)**  
    Use power attributes to track limits, deductibles, copays, coinsurance, and out of pocket maximums. Create power attributes the same way you create regular attributes, in the same attribute categories, and then complete some extra configuration steps.