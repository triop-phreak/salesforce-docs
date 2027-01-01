---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6601aabba1c14e0a261cdc7e91972637c8b6a2c489f8add5814f2ddd3652ebc0
title: Attribute Rules and Attribute Value Rules Structure for Batch Loading
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_attribute_rules_and_attribute_value_rules_structure_for_batch_loading_609161.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_rules_and_attribute_value_rules_structure_for_batch_loading_609161.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dae8521502939153abafcead5f32e6b1cb725441f5db8b0073ba86dc0f370459
description: If you have to add attribute rules or attribute value rules to hundreds or thousands of products, you can write scripts to batch load rules directly into the database.
products:
  - Insurance
release: "264"
---
# Attribute Rules and Attribute Value Rules Structure for Batch Loading

If you have to add attribute rules or attribute value rules to hundreds or thousands of products, you can write scripts to batch load rules directly into the database.

One of the important things you must decide before you load attribute rules and attribute value rules is at what level you want to store the rules. You have two choices:

- Product Child Item (PCI) level
    
    A PCI is a coverage, insured item, or insured party that is attached to a root product
- Spec level
    
    A spec is a coverage spec, insured item spec, or insured party spec

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Attributes assigned directly to a root product are always stored at the product level.

This is what it looks like when an attribute rules is stored at the PCI level:

![Illustrates attribute rules stored at the PCI level.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attributeruleonpci_callout.jpg)

Attributes can be assigned at the root product PCI level by storing the PCI Id in the Object Id column of the Attribute Assignment table. To find the PCI Id, go to the Related tab on the root product page:

![Illustrates the location of the Related tab on the root product page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/productchilditems_callout.jpg)

Alternately, attributes can be assigned at the spec level by storing the Product Id in the Object Id column of the Attribute Assignment table.

![Illustrates the location of the Product Id in the Object Id column of the Attribute Assignment table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attributerulespeclevel_callout.jpg)

If you haven't yet associated specs to products, you can load rules to the attributes on the specs identified by the Product ID of the spec. When you add this spec to a root product, the rules come over with the spec.

If you've already created your root products and added coverages and insured items to them, we recommend that you add rules at the root product PCI level—the coverage attached to the product won't inherit any changes you make at the coverage spec level.

## Batch Loading

- [Batch Load Attribute Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_batch_load_attribute_rules_609199.htm&release=264.0.0&type=5 "You can write scripts to batch load attribute rules directly into the database.")
    
    You can write scripts to batch load attribute rules directly into the database.
- [Batch Load Attribute Value Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_batch_load_attribute_value_rules_609278.htm&release=264.0.0&type=5 "An attribute value rule is a rule you assign to one specific attribute value.")
    
    An attribute value rule is a rule you assign to one specific attribute value.

- **[Batch Load Attribute Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_batch_load_attribute_rules_609199.htm&release=264.0.0&type=5)**  
    You can write scripts to batch load attribute rules directly into the database.
- **[Batch Load Attribute Value Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_batch_load_attribute_value_rules_609278.htm&release=264.0.0&type=5)**  
    An attribute value rule is a rule you assign to one specific attribute value.