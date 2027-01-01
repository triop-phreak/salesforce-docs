---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e32f72ab26d77992a7184a628691b97b371f45ecdf1fdda072ee9b74a59938a4
title: Specify Rating Procedure on Root Product Specs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_specify_rating_procedure_on_root_product_specs_610402.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_specify_rating_procedure_on_root_product_specs_610402.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2661c85874d5f54462d477e065fab34b8a1206c049fd6d47a17406300b0c589
description: To get the correct pricing for each insurance product, assign a rating procedure to each root product spec.
products:
  - Insurance
release: "264"
---
# Specify Rating Procedure on Root Product Specs

To get the correct pricing for each insurance product, assign a rating procedure to each root product spec.

1. Go to the root Product spec page, click the **Details** tab, and then click **Edit**.
    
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
    - For Integration Procedures, enter the Type\_Subtype of the Integration Procedure.
4. Click **Save**.