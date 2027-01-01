---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d861504bd10a183407af379307f025e9b07fc42bbc2ff1b359ecbf26e9585aba
title: Product Modeling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 782b49f9bbddd0612136d8f05dcb09772db5ba2915cb33e6ec177c6011fe42eb
description: Policies, coverages, and benefits are modeled as products by using specific record types, such as root product, coverage specification, and benefit specification. During product modeling, you create a hierarchical model where coverages are nested under policies and benefits are nested under coverages. During modeling, all of these entities are modeled as products.
products:
  - Insurance
release: "264"
---
# Product Modeling

Policies, coverages, and benefits are modeled as products by using specific record types, such as root product, coverage specification, and benefit specification. During product modeling, you create a hierarchical model where coverages are nested under policies and benefits are nested under coverages. During modeling, all of these entities are modeled as products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

Watch this video to see how to model policies, coverages, and benefits as products and build a hierarchical product model for your insurance brokerage.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Product Modeling](https://salesforce.vidyard.com/watch/8DfF7h1hZHiqVQxeGVrapU).

## Key Objects

- Product: Represents items or services sold to customers, either simple (no hierarchy) or bundled. Product Catalog Management is used by insurance carriers to create sellable units with features such as qualification rules, validations, pricing. Brokerages use a limited version.
- Record Types: A record type is used to set up different types of product and helps you have different versions of product record for different processes and purposes. The root product, coverage specification, and benefit specification record types are shipped out of the box and are used to model policies, coverages, and benefits.
- Product Component Group: Represents logical grouping of associated products in a bundle. Child components are added under this group.
- Product Classification: Represents a template to create similar products with inheritable attributes.
- Attribute: Describes product properties. For example, Deductible, Copay, and Coinsurance.
- Hierarchy: Represents the hierarchical structure that’s used to model bundled products like Employee Benefits. For example, a product component group such as Coverages is used to add coverage specifications such as Medical, Dental, and Vision under the Employee Benefits root product.

- **[Product Model for Plan Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_plan_benefits.htm&release=264.0.0&type=5)**  
    In Product Catalog Manager, build a product model to manage data entry for plan benefits across health-related coverages