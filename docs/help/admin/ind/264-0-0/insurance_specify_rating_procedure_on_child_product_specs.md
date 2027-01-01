---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dac24518d0924f061313236b027794c57b89b75ea2689a0ae28ddbac8ac33ad4
title: Specify Rating Procedure on Child Product Specs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_specify_rating_procedure_on_child_product_specs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_specify_rating_procedure_on_child_product_specs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49725e02f36040b95144bd92a92542832a3a3e92f827b122da1b2e9c71fdcc23
description: To use unique pricing for insured items and insured parties within a root product's hierarchy, assign a rating procedure to a child product spec.
products:
  - Insurance
release: "264"
---
# Specify Rating Procedure on Child Product Specs

To use unique pricing for insured items and insured parties within a root product's hierarchy, assign a rating procedure to a child product spec.

1. Go to the child Product spec page, click the **Details** tab, and then click **Edit**.
    
    If you don't see an **Edit** button, find it in the Actions menu.
2. Enter a **Rating Procedure Type**.
    
    - Expression Set
        
        Expression sets are the calculation engine of business rules.
    - Calculation Procedure
        
        Calculation procedures are part of the Industries packages.
    - Integration Procedure
3. Enter a **Rating Procedure Name**.
    
    - For expression sets, enter the expression set name.
    - For calculation procedures, enter the calculation procedure name.
    - For Integration Procedures, enter the `Type_Subtype` of the Integration Procedure.
4. Click **Save**.