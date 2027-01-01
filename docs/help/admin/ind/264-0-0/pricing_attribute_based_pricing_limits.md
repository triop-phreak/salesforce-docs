---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de70936ee89baab94c328ab408fbc1093eb57633a6807ce8269a8f59d1540e44
title: Attribute-Based Pricing Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_attribute_based_pricing_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_attribute_based_pricing_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62e726834d227c112a628c893b5fd7b8449565051e9c5c4a4722b43e96793755
description: Keep these guidelines in mind when configuring attribute-based adjustments.
products:
  - Revenue Cloud
release: "264"
---
# Attribute-Based Pricing Limits

Keep these guidelines in mind when configuring attribute-based adjustments.

- When you configure adjustments by using numeric data types (Number, Currency, Percentage) or number picklists, the pricing engine automatically stores whole numbers with a decimal (for example, 10 is stored as 10.0). For the configurator to successfully match the attribute and apply the discount at run time, the input value must explicitly include the ‘.0’. If you pass a whole number without the decimal, the adjustment doesn't apply.
- While attribute-based pricing supports picklists for all other data types, you can't use a picklist with a Boolean data type (for example, mapping custom text like "Available" or "N/A" to true or false values). If you try to save an adjustment configured with a Boolean picklist, you get a design-time error. Instead, create an attribute of type Checkbox or Boolean.
- When configuring price-impacting attributes, use only attributes that belong directly to the selected product classification (or subclassification). While attributes inherited from a parent product classification can appear in the configuration UI, selecting them causes a validation error when you save the adjustment.
- The pricing engine doesn't support attribute-based adjustments for attributes with an overridden bundle context. For a product within a bundle, define the attribute once instead of creating an overridden attribute. The override prevents the adjustment from applying.