---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e57d8398d6752f2938ae0b35296263c2aefe8ad7c59445062e189a4033f0c4
title: Auto Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_product_model_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f09fee670e379e5af4803a09639f1505bd792d5ac99e506ad562fc90339f77
description: The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely Multi Auto and Commercial Auto.
products:
  - Insurance
release: "264"
---
# Auto Product Model

The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely **Multi Auto** and **Commercial Auto**.

This diagram shows the product model for the Multi Auto root product at a high level:

![Illustrates the product model for the Multi Auto root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-4ba167bf-e1ee-06b8-7caa-c36f374e20d6-en.png)

This diagram shows the product model for the Commercial Auto root product at a high level:

![Illustrates the product model for the Commercial Auto root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-95410d68-b3ca-74de-0328-508093bbb9ec-en.png)

Here's a deep dive into each product model:

- Multi Auto Product Model
    
    The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.
- [Commercial Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_product_model_omnistudio.htm&release=264.0.0&type=5 "The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles that are tied to a single location.")
    
    The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles from a single locations.

- **[Multi Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_product_model_omnistudio.htm&release=264.0.0&type=5)**  
    The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.