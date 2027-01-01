---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4697e28ee9c2893ab323fc6cc841d9caad0e24a8b483c98a7631f06a0b4b3323
title: Attributes for Auto Claims Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attributes_for_auto_claims_products_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attributes_for_auto_claims_products_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ff82b2277f0caea305f78252a5fcb39464e047d15f9f28a402647273b1bc2f6
description: All the attributes used in the Auto claim product and the claim item spec, claim injury spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.
products:
  - Insurance
release: "264"
---
# Attributes for Auto Claims Products

All the attributes used in the Auto claim product and the claim item spec, claim injury spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Auto Claim product model? Visit the \[claims attribute catalog\] and the [Auto Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_attribute_catalog_omnistudio.htm&release=264.0.0&type=5 "In this catalog, all attributes used for the Auto line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

For specific limit and deductible attributes that we use to describe policy terms, more information is defined:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type

Attributes that have these fields set are called power attributes. Power attributes defined for policy terms so that the claims system can track them.

![Power Attributes in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-90a9ef28-5581-b632-2264-43924c67e174-en.png)

To learn more about power attributes, including when to use them and how to set them up, see [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").

The attribute's Value Data Type, available values, default selected value, rating status, and other specifics are configured on the insured item spec, insured party spec, coverage spec, or root product spec.

For example, this attribute configuration comes from the Comprehensive coverage spec:

![Illustrates the Deductibles.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-ba152967-6020-8193-9e17-7287e2f0f156-en.png)

A common attribute configuration used in auto coverage specs is the split limit attribute. This attribute type is used when several policy terms need to be displayed and selected together by customers. But Vlocity needs to access and act on each attribute independently for rating, rules, and claims.

The Uninsured Motorist coverage contains a Limit attribute that's got a split limit.

![The Product UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-cef6121b-b0a7-ec2f-6cee-623109d2e664-en.png)

To configure this split limit attribute, we selected Multiselect Picklist for the Value Data Type and created a Value Decoder to help Vlocity work with the split limit attribute values.

![The Limit UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-0234a448-99e5-16b1-2f08-e5f0311d7ebd-en.png)