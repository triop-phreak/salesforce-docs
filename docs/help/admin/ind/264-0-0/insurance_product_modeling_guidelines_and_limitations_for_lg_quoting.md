---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84bc1d4297ea4212975d6343c90c43c0fca877ffab251be3d6f68fe5613a248f
title: Product Modeling Guidelines and Limitations for Large Group Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_product_modeling_guidelines_and_limitations_for_lg_quoting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_product_modeling_guidelines_and_limitations_for_lg_quoting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e79d35b856f0ae7caef063dc2e829f35c60ddf7d8c52fadb85d339a880542d4
description: An insurance product model is a structured definition of a product that a company sells, then services. A product model acts as a blueprint for an insurance product. In a group quoting scenario, a product is called a plan.
products:
  - Insurance
release: "264"
---
# Product Modeling Guidelines and Limitations for Large Group Quoting

An insurance product model is a structured definition of a product that a company sells, then services. A product model acts as a blueprint for an insurance product. In a group quoting scenario, a product is called a plan.

Creating plans for group quoting is similar to creating products for other types of quoting scenarios–with a few exceptions. If you're interested in learning more about the basics of product modeling, read [Build Insurance Product Models](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_and_health_product_models_603786.htm&release=264.0.0&type=5 "An insurance product model is a structured definition of a product that a company sells, then services. A product model acts as a blueprint for an insurance product.").

When you create a plan for group quoting, specify the Pricing Strategy Type in the product configuration. You can select either **Member Based** or **Summary Based**. Member Based products support rating at the individual member or family level. Summary Based products support rating at the group summary level.

You can rate up to 30 Summary Based plans and up to 150,000 census members at a time. With Member Based plans you can rate up to 30 plans and 3,000 members at a time. If you need to rate more than 30 plans in a quote, don’t use the Rate All Plans button. Instead, rate the first 30 plans individually by using the Rate Plan button for each plan. Wait for the rating to complete on those 30 plans, and then start rating the next set of up to 30 plans by using the Rate Plan button.