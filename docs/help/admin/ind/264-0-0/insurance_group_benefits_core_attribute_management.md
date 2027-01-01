---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0930786f71a11afb99f94ea1806e4a58cfc6cbd6e8ab0d877c9768123a6ab64f
title: Attribute Management for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_attribute_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_attribute_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 406c45f9f61dff3ec379d8612ace5b082511f62fd71b59636fd0f59be9c9dfdb
description: "Attributes define the details of your group benefit products, such as age for members or deductible for coverages. Building attributes is a step-by-step process: first define reusable picklists, then create attributes, and finally organize them into categories. This approach keeps your model structured and reusable across products."
products:
  - Insurance
release: "264"
---
# Attribute Management for Group Benefits

Attributes define the details of your group benefit products, such as age for members or deductible for coverages. Building attributes is a step-by-step process: first define reusable picklists, then create attributes, and finally organize them into categories. This approach keeps your model structured and reusable across products.

- **[Define Attribute Picklists for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_define_attribute_picklists.htm&release=264.0.0&type=5)**  
    Start by defining picklists that hold reusable sets of values. You reference these picklists later when you create attributes. For example, a Deductible attribute can pull values like $50, $100, $250. To use picklists with your attributes, define the picklists first before creating the attributes.
- **[Create Attribute Definition for Insurance Products](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_define_product_attributes.htm&release=264.0.0&type=5)**  
    Once you have picklists, define attributes to capture the characteristics of your insurance products. Attributes represent the details you evaluate during quoting and configuration. For example, Deductible and Limit are attributes of a coverage, while Age and Gender are attributes of a member.
- **[Organize Insurance Attributes with Categories](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_organize_attributes_with_categories.htm&release=264.0.0&type=5)**  
    Attribute categories are optional, but they help organize large sets of attributes into meaningful groups. For example, you can group First Name, Last Name, Age, Gender, and Marital Status under a category called Personal Information. This makes it easier to manage and assign attributes to product classifications.