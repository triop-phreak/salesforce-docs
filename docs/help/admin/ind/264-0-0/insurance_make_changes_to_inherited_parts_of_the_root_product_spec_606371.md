---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 653b82aa1c064619178e5c2d5fbc455b4a39cad2fc502d352d48d777b19436bd
title: Make Changes to Inherited Parts of the Root Product Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_make_changes_to_inherited_parts_of_the_root_product_spec_606371.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_make_changes_to_inherited_parts_of_the_root_product_spec_606371.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ededa737cfc4bf31a127c31793977e69b0951a43dac37ae68fc18e80610e7166
description: After you create a product class-based root product spec, you can make some changes to the parts that are inherited from the product class. But some inherited things can't be changed on the root product spec.
products:
  - Insurance
release: "264"
---
# Make Changes to Inherited Parts of the Root Product Spec

After you create a product class-based root product spec, you can make some changes to the parts that are inherited from the product class. But some inherited things can't be changed on the root product spec.

Here's what you can do and change on the root product spec:

- Coverage attributes can be modified as follows:
    
    - Add attribute value rules to any listed attribute values
    - Change the default attribute value in a preconfigured list of values
    - Change the Read Only and Rating status on a coverage attribute
    - Change the Rating Input/Output Mapping and Rating Attributes Use on a coverage attribute
- Add additional coverages
- Add additional insured items and insured parties
- Modify insured item and insured party attributes
- Add rules to insured item attributes and insured party attributes
- Add additional rating facts
- Modified rating fact attributes
- Add new product-level attributes
- Modify product-level attributes
- Add additional underwriting rules

Here's what you can't do or change on the root product spec:

- Inherited coverages can't be deleted
- Inherited coverages can't have their Optional status, Parent Insured Item, or optional coverage rules modified
- Attributes on coverages can't have their Value Data Type or Is Configurable checkbox modified
- You can't add attribute values to a list of available attribute values on a coverage
- Modify inherited eligibility rules
- Modify inherited underwriting rules