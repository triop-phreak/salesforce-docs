---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 550425656449592fea8bb0c669a4907fe728b15e08f9f028a682f378de701e78
title: Child Spec Inheritance with Product Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_child_spec_inheritance_with_product_classes_604322.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_child_spec_inheritance_with_product_classes_604322.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 291d96e84295c53bc60e62f2a4a6270bb80ea493f763acd139c65eee877b00de
description: Child spec inheritance, which includes coverages, insured items, insured parties, and rating facts, exists at two levels.
products:
  - Insurance
release: "264"
---
# Child Spec Inheritance with Product Classes

Child spec inheritance, which includes coverages, insured items, insured parties, and rating facts, exists at two levels.

Whole child specs are inherited from the product class. You create a complete product class by adding child specs to it.

You can add new child specs to a product model that's based on a product class.

Attributes, attribute configuration, attribute rules, and attribute value rules on those child specs are inherited directly from the child specs, not from the product class.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/inheritance_classandcoverage.png)

You can make changes to attributes, attribute configuration, attribute rules, and attribute values directly on a product model that's based on a product class. Making a change like this creates an override of the original child spec.

Instead, you can override them on a single product model. Or you can make a change to the original child spec, and that change will be inherited by all the product models that use that child spec.

You cannot change any of these things on a product class.