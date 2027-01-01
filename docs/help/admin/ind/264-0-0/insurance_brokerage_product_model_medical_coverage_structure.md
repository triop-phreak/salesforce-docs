---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 585d913977f05422124db229954cc462be871df34001fc640ed6b40f9f2cace2
title: Medical Coverage Product Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_medical_coverage_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_medical_coverage_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dfebd820ca9f5b3560e0fd98054450e9c6bd86290e3867c6ffc7da09a5470a3
description: Model the medical coverage product structure under the Employee Benefits root product.
products:
  - Insurance
release: "264"
---
# Medical Coverage Product Structure

Model the medical coverage product structure under the Employee Benefits root product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

Modeling the structure involves creating product component groups for each benefit, and creating product classifications for each component group. After the classifications are ready, add attributes definitions and assign them to the classifications. The last step is to create benefit products and add them to the product component group. For the detailed coverage product structure that you need to create, see [Plan Benefits Sample Information](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_sample_benefits_information.htm&release=264.0.0&type=5 "Use the plan benefits information to model the medical, dental, and vision coverage products under the Employee Benefits root product.").

- **[Create Product Component Groups for Medical Product](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_pcg_medical.htm&release=264.0.0&type=5)**  
    Create functional structures to organize benefits for Medical products under specific groups using the product component groups.
- **[Create a Product Classification](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_product_classification_create.htm&release=264.0.0&type=5)**  
    Create a product classification across benefit specifications. This way, you can create a single product classification that includes all the attributes you need, and then use that product classification to create multiple benefit specifications.
- **[Create an Attribute Definition with Currency and Percent Data Type](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_attribute_definition_currency_percent.htm&release=264.0.0&type=5)**  
    Create an attribute to describe the product properties. Create all attribute definitions that have the data type as currency or percent. For example, Deductible, Copay, and OOP Max have currency as data type and Coinsurance has percent as data type.
- **[Create Attribute Definition with Picklist Data Type](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_attribute_definition_picklist.htm&release=264.0.0&type=5)**  
    Create a Deductible Waiver attribute definition that’s a picklist with Deductible Waived and Deductible not waived picklist values. Create all attribute definitions with picklist data type. For example, Emergency Room Copay Waived and Retail Copay Multiplier.
- **[Assign the Attribute to the Product Classification](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_assign_attribute_pcg.htm&release=264.0.0&type=5)**  
    After creating a product classification and attribute, assign the attribute to the product classification. For example, assign the Deductibles attribute to the Annual Deductibles product classification.
- **[Create and Add Benefit Product to the Product Component Group](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_benefit_product_create_add_pcg.htm&release=264.0.0&type=5)**  
    Create the benefit products for each product classification and then add them to the product component group. For example, create Annual Deductible/ Individual and Annual Deductible/ Family benefit products under Annual Deductible product classification and then add them to the General Plan Information Product Component Group.