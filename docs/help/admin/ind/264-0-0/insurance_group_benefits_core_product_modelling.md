---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f21ab102e6acd3a5d229d53661e3722c26d4a5ce2d5fdf6d357aeab4d41458c
title: Set Up Group Benefits Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_product_modelling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_product_modelling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6521fce396e9ea6f0a660de3fc4fd70febefcf05f2f667d9a4a0bbd70142ca4a
description: Model group insurance products like Medical Platinum with group classes, census members, and coverages in a reusable hierarchy. This flexible structure supports different group benefit plans and keeps quoting, rating, and enrollment consistent. It also helps insurers deliver accurate group quotes and provide members with a smoother plan selection experience.
products:
  - Insurance
release: "264"
---
# Set Up Group Benefits Product Model

Model group insurance products like Medical Platinum with group classes, census members, and coverages in a reusable hierarchy. This flexible structure supports different group benefit plans and keeps quoting, rating, and enrollment consistent. It also helps insurers deliver accurate group quotes and provide members with a smoother plan selection experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

This guide walks through building a sample group insurance product called Medical Platinum. The model includes:

- Group Classes: Executives, Managers, Associates
- Census Members: Employees and dependents
- Group Coverages: Preventive Care, Surgery, Critical Illness

By the end, you’ll have a complete product hierarchy that can be used in group quoting and rating.

To get the most out of Salesforce Insurance it helps to have a good understanding of Product Catalog Management, Pricing, Product Discovery, and Attribute Management. These concepts form the foundation for modeling group benefits products.

Key Objects in Group Product Modeling

- Product – Represents sellable insurance plans or components. A product can be a simple plan (no hierarchy) or a bundled product, such as a group health plan with multiple coverages.
- Product Component Group – Groups related components inside a bundle. For example, the Coverages group holds all coverage products under a member product.
- Product Classification – Provides a template for creating similar products that share attributes. For example, the Member classification includes attributes such as Age, Gender, and Smoker Status.
- Attribute – Defines product characteristics. For example, Deductible, Copay, and Coinsurance for coverages, or Age and Gender for members.
- Hierarchy – Represents the product structure. For example:
    
    ![group benefits product hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_product_hiearchy.png)

What’s Next

The rest of this guide takes you step by step through building the Medical Platinum product model. You’ll:

- Create attributes and categories to capture product details.
- Define product classifications as reusable templates.
- Build products and connect them in a bundle hierarchy.
- Associate attributes with products and classifications.
- Configure extended attributes to pull values from census and summary objects.
- Organize products into catalogs and categories for plan selection.
- Set up pricing and selling models to support quoting and rating.

- **[Product Specification Hierarchy for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_product_spec_overview.htm&release=264.0.0&type=5)**  
    The product model for group benefits is built on a clear hierarchy where each layer serves a distinct purpose. The following table summarizes the role of each product spec, the type used, common attributes, and examples you’ll work with in the Medical Platinum model.
- **[Attribute Management for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_attribute_management.htm&release=264.0.0&type=5)**  
    Attributes define the details of your group benefit products, such as age for members or deductible for coverages. Building attributes is a step-by-step process: first define reusable picklists, then create attributes, and finally organize them into categories. This approach keeps your model structured and reusable across products.
- **[Manage Classifications and Products for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_cover_manage_products.htm&release=264.0.0&type=5)**  
    Product classifications and products define the structure of your group insurance model. A classification acts as a template to group attributes and make them reusable across products. Products represent the actual insurance plans and components that are bundled into your hierarchy. Together, they form the foundation of the group benefits product model.
- **[Set Up Group Benefits Product Category and Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_product_category_and_catalog.htm&release=264.0.0&type=5)**  
    A catalog organizes all of your group insurance offerings into a single structure, while categories group products into meaningful sections (for example, Medical or Dental). In Group Benefits, catalogs and categories control how products are displayed during quoting and plan selection.