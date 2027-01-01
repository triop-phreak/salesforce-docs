---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79be3bd963455970e5ff9f567f9c61c497f6d7face40e6b5930f954ab7aa1cb5
title: Product Model for Plan Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_plan_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_plan_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4ff82fde7241d4130cd315e71c11c3704013905aea65dce0143d750767ec159
description: In Product Catalog Manager, build a product model to manage data entry for plan benefits across health-related coverages
products:
  - Insurance
release: "264"
---
# Product Model for Plan Benefits

In Product Catalog Manager, build a product model to manage data entry for plan benefits across health-related coverages

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

Model plan benefits under Medical, Dental, and Vision coverage for an Employee Benefits health policy by using the [sample plan benefit information](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_sample_benefits_information.htm&release=264.0.0&type=5 "Use the plan benefits information to model the medical, dental, and vision coverage products under the Employee Benefits root product.").

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_modelling_prerequisites.htm&release=264.0.0&type=5)**  
    Here are a few things to consider before building a product model.
- **[Create a Root Product](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_root_product_create.htm&release=264.0.0&type=5)**  
    Create a root product to organize multiple coverage and benefits products into a hierarchical structure. You can add child products beneath a bundled product. This helps you model your products in a way that is aligned with your business needs.
- **[Create Product Component Group](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_pcg_create.htm&release=264.0.0&type=5)**  
    Create a product component group to organize product components and make it easier to configure coverages.
- **[Create Product Structure for Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_benefits_product__structure_create.htm&release=264.0.0&type=5)**  
    Create a coverage product structure by defining product components, coverage specifications, and child components. The structure represents the relationships between components and child components. Use this procedure to create all coverage specifications.
- **[Add the Coverage Specifications to the Product Component Group](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_coverage_specification_add.htm&release=264.0.0&type=5)**  
    Add the child components, which are coverage specifications, to a product component group so that the associated products are grouped together.
- **[Medical Coverage Product Structure](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_medical_coverage_structure.htm&release=264.0.0&type=5)**  
    Model the medical coverage product structure under the Employee Benefits root product.
- **[Plan Benefits Sample Information](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_sample_benefits_information.htm&release=264.0.0&type=5)**  
    Use the plan benefits information to model the medical, dental, and vision coverage products under the Employee Benefits root product.