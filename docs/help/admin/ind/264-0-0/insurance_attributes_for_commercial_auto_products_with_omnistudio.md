---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca74b49bf5e106ae2a3eb8a87f864e990dbc8081a99b453620db22d82b3381d5
title: Attributes for Commercial Auto Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attributes_for_commercial_auto_products_with_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attributes_for_commercial_auto_products_with_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66e7271ccdd52b8c1693206a8743b8dd89d137038322c642495cfeea8c029ec1
description: All the attributes used in the CommercialAuto insurance product and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.
products:
  - Insurance
release: "264"
---
# Attributes for Commercial Auto Products

All the attributes used in the CommercialAuto insurance product and the insured item spec, insured party spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

Want to see a complete list of the attributes used in the Multi Auto product model? Visit the [Auto Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_attribute_catalog_omnistudio.htm&release=264.0.0&type=5 "In this catalog, all attributes used for the Auto line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.").

In the Vlocity Attribute Designer, basic information is defined for all attributes, such as name and attribute code.

![The Vlocity Attribute Designer UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-e61eaf01-0aba-612f-6b47-5e83712dceb7-en.png)

For specific limit and deductible attributes that we use to describe policy terms, more information is defined:

- Attribute Class
- Attribute Scope
- Applicable Actions
- Applicable Item
- Value Type

Attributes that have these fields set are called power attributes. Power attributes defined for policy terms so that the claims system can track them.

![Power Attributes in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-90a9ef28-5581-b632-2264-43924c67e174-en.png)

To learn more about power attributes, including when to use them and how to set them up, see [Policy Terms as Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_terms_as_power_attributes_617749.htm&release=264.0.0&type=5 "Enforce policy terms such as limits and deductibles by using power attributes. The \"power\" in power attributes comes from the extra metadata that you can configure for them. Insurance uses this metadata to track attributes as policy terms, from the product model to the policy record, and then on to claims against the policy.").