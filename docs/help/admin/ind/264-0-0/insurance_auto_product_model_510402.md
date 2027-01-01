---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4ccf7a0d709ce823683cb1dde69f0f94457b85b9df45896aa0094f74e27282
title: Auto Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_product_model_510402.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_510402.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9367b5169ac35392ed7e660a91d23f23cf242e7487c05f355d85986750b05fd0
description: The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely Multi Auto and Commercial Auto.
products:
  - Insurance
release: "264"
---
# Auto Product Model

The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely **Multi Auto** and **Commercial Auto**.

This diagram shows the product model for the Multi Auto root product at a high level:

![Illustrates the high-level product model for the Multi Auto root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/express_multiautoproductmodel.png)

This diagram shows the product model for the Commercial Auto root product at a high level:

![Illustrates the product model for the Commercial Auto product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/commercial_auto.png)

Here's a deep dive into each product model:

- [Multi Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_510402.htm&release=264.0.0&type=5 "The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely Multi Auto and Commercial Auto.")
    
    The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.
- [Commercial Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_auto_product_model_526841.htm&release=264.0.0&type=5 "The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles that are tied to a single location.")
    
    The Commercial Auto product is a single-instance product model that lets businesses create quotes for multiple vehicles from a single locations.

- **[Multi Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_product_model_510425.htm&release=264.0.0&type=5)**  
    The Multi Auto product is a multi-instance product model that lets users create quotes for multiple vehicles driven by multiple drivers. This product model has the flexibility to handle complex combinations, such a quote that's got three vehicles and four drivers who aren't all associated to the same vehicles.