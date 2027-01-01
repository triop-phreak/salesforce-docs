---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8196c52db33afcf41bc41b2079f6967e37c287820020673ebc2a4052e5ea408e
title: Group Voluntary Benefits Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_voluntary_benefits_product_model_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_voluntary_benefits_product_model_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aeb81f3a3fb0913ff9156ebcc296c66488e5b1a01e31009d68ddf1e219855df
description: To get the most out of the Group Voluntary Benefits Application, you need to understand how it's built. So read on to learn more about its product model.
products:
  - Insurance
release: "264"
---
# Group Voluntary Benefits Product Model

To get the most out of the Group Voluntary Benefits Application, you need to understand how it's built. So read on to learn more about its product model.

The product model underpins all the business processes used in the Group Voluntary Benefits line of business. It has the products:

- Member Based: Medical, Vision, Dental, Critical Illness
- Summary Based: Dental Summary

Here's the high-level product model for the Critical Illness root product:

![Illustrates the product model for critical illness](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/ci_root_product.png)

Read on for the components of member-based and summary-based products.

## Coverages

The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.

To learn about the coverage specs for member-based products, see [Coverages for Member-based Products](https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_member-based_products.htm&release=264.0.0&type=5 "The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.").

To learn about the coverage specs for summary-based products, see [Coverages for Summary-Based Products](https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_summary_based_products.htm&release=264.0.0&type=5 "The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.")

## Rating Facts

The spec that contains attributes used to rate an insurance or health product. The attributes in a rating fact spec are data needed to rate a product, but aren't stored with the product. Rating fact spec data is often pulled from other parts of Vlocity, such as Account, Census, Census Member or from third-party systems.

The `TransformCensusMemberRatingFactsStd` Omnistudio Data Mapper is used to transform data from objects, such as account, census, census member to the corresponding rating fact attributes.

## Attributes

Attributes are the building blocks of specifications. They define the details of the data that's included in products. All the attributes used in the member-based and summary-based product models and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.

The attribute's value data type, available values, default selected value, rating status, and other specifics are configured on the coverage spec or root product spec. Attributes are further arranged into Attribute Categories.

- **[Group Voluntary Benefits Attribute Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_group_voluntary_benefits_attribute_catalog_omnistudio.htm&release=264.0.0&type=5)**  
    All attributes used for the Group Voluntary Benefits line of business are listed by Attribute Category. Each Attribute Category has its own table, which includes attribute codes and the product specs the attributes are used by.
- **[Coverages for Member-based Products](https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_member-based_products.htm&release=264.0.0&type=5)**  
    The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.
- **[Coverages for Summary-Based Products](https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_summary_based_products.htm&release=264.0.0&type=5)**  
    The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.