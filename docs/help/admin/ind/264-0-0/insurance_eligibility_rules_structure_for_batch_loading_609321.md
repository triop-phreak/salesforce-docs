---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01ac723cf1bb2850945546f24f69547c20c73b844459633a17644f74aeabe763
title: Eligibility Rules Structure for Batch Loading
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_eligibility_rules_structure_for_batch_loading_609321.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_eligibility_rules_structure_for_batch_loading_609321.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 175d9bbc7b8318125b24e98c8a2593b14ac1763c8477d791fa9cfef65f637058
description: If you have to add eligibility rules at the root product level or at the optional coverage level to hundreds or thousands of products, you can write scripts to batch load rules directly into the database.
products:
  - Insurance
release: "264"
---
# Eligibility Rules Structure for Batch Loading

If you have to add eligibility rules at the root product level or at the optional coverage level to hundreds or thousands of products, you can write scripts to batch load rules directly into the database.

## Root Product Eligibility Rules

Before you batch upload root product eligibility rules, create a plan that includes the following:

- Product Ids for each product that needs eligibility rules
- Definition of each rule

Root product eligibility rules are stored in the `Product2.EligibilityCriteria__c` field.

The only data you need to load into this field is the expression that creates the condition for the rule.