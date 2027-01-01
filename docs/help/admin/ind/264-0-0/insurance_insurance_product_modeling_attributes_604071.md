---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34595478c0cf4b3c5d6b0612253b2cd503a7f236945aafaf2b484afab5e95ad3
title: Insurance Product Modeling Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_product_modeling_attributes_604071.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_product_modeling_attributes_604071.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35e7e30492519b0cdc66e0b1c3eff33d9a41cb0e76feed5d5a4b993e0738f30e
description: Attributes are the building blocks of specifications. They define the details of the data that's included in insurance and health products.
products:
  - Insurance
release: "264"
---
# Insurance Product Modeling Attributes

Attributes are the building blocks of specifications. They define the details of the data that's included in insurance and health products.

These three examples show coverages in auto, medical, and dental insurance. In Insurance, the orange boxes are modeled as coverage specs. The green boxes are attributes within each coverage spec.

![Coverages diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_modeling_attributes_structure.png)

When you're building your product models, you'll create your attributes first. When you add those attributes to specifications, that's when you'll define each attribute's behavior. For example, you specify whether users can input values (or not) and how they do that, give the attributes a range of values users can choose from (or a single value), and choose whether the attributes will be considered in rating the product.

Some common attributes in insurance products are:

- Deductible
- Limit
- Co-pay
- Co-insurance
- Maximum out-of-pocket
- Waiting period
- Exclusion

To learn how to create attributes, see [Product Attributes in Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_product_attributes_in_product_specs.htm&release=264.0.0&type=5 "Product attributes are key pieces of the whole Vlocity Insurance and Vlocity Health platform. They define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy. Attributes include inputs to rating (pricing), and characteristics that define claims.").