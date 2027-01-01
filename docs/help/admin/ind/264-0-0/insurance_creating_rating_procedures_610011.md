---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94001d92eae82e957ee9d6d0fd305c9b996812dc70a3cd4ae86eddf274cc3849
title: Create Rating Procedures for Insurance Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_creating_rating_procedures_610011.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_creating_rating_procedures_610011.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc13e28520c7ad92b445f864f7775a6a84e364fe85cafdcba252e1b22f6dab9a
description: Before you start plugging rating information into rating procedures, analyze your existing rating system and the steps involved in pricing insurance products. Then translate these steps into lookup tables, expression sets, and Integration Procedures.
products:
  - Insurance
release: "264"
---
# Create Rating Procedures for Insurance Products

Before you start plugging rating information into rating procedures, analyze your existing rating system and the steps involved in pricing insurance products. Then translate these steps into lookup tables, expression sets, and Integration Procedures.

## Analyze Existing Rating Manuals and Procedures

Start with the total premium for a product. Figure out the formula used to derive the total premium, and then work backward step by step to deconstruct the calculations and lookups used to arrive at the amount. Identify the variables used in the formula and where each one comes from, for example:

- Inputs.
- Constants.
- Tables, possibly with inputs and outputs.
- Nested formulas.

Understand the "why" for each step in your rating system to be sure you're getting the right data into the formula. While you're analyzing the system, look for patterns and opportunities to simplify or consolidate tables.

## Create Rating Procedures by Using Business Rules Engine

Use Business Rules Engine components to create business rules that perform the lookups and calculations involved in rating insurance products and health plans. Depending on your business needs, you can also use an Integration Procedure as a rating procedure.

1. Create lookup tables.
2. Create expression sets.
    
    Before activating your expression set, run simulations with default and custom test input variables. Different decision matrices or sub expression versions called in an expression set version can have different start date time and end date time values. Test different versions by changing the Effective Date value. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set.
3. For the most complex ratings, or if you use a third-party rating engine, create Integration Procedures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you have Integration Procedures from earlier releases, you can use calculation matrices and calculation procedures instead of lookup tables and expression sets.

## See Also

- Business Rules Engine
- [Simulate and Activate Your Expression Set Version](https://help.salesforce.com/s/articleview?id=ind.simulate_and_activate_the_expression_set.htm&type=5)
- [Integration Procedure as Rating Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedure_as_rating_procedure_610568.htm&release=264.0.0&type=5 "If you calculate ratings for multi-instance insurance products or health plans, or if you use a third-party rating engine, use an Integration Procedure as a rating procedure.")

## See Also

- [Business Rules Engine](https://help.salesforce.com/s/articleview?id=ind.business_rules_engine.htm&type=5)
- [Simulate and Activate Your Expression Set Version](https://help.salesforce.com/s/articleview?id=ind.simulate_and_activate_the_expression_set.htm&type=5)
- [Integration Procedure as Rating Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedure_as_rating_procedure_610568.htm&release=264.0.0&type=5 "If you calculate ratings for multi-instance insurance products or health plans, or if you use a third-party rating engine, use an Integration Procedure as a rating procedure.")