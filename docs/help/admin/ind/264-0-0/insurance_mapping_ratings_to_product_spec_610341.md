---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0a61820ab1cd1a0ce356b0202f208e03c9bc7c3864de837d72ca4c9eae755a7
title: Map Ratings to Product Specs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_mapping_ratings_to_product_spec_610341.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40104466018b54e1a64f08621b6e114a14e905ad975b121fda553439b47c4c30
description: After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.
products:
  - Insurance
release: "264"
---
# Map Ratings to Product Specs

After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.

Before you get started, make sure these items are configured and ready to use:

- Rating procedure
    
    - Lookup tables
    - Expression sets
        
        Keep the input variable names and output variable names used in expression sets handy. You map these names to attributes later.
- Integration procedures (if used for rating)
- Coverage specs with attributes
- Insured item specs with attributes
- Insured party specs with attributes
- Root product specs with attributes

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you have Integration Procedures from earlier releases, you can use calculation matrices and calculation procedures instead of lookup tables and expression sets.

- **[Specify Rating Procedure on Root Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_specify_rating_procedure_on_root_product_specs_610402.htm&release=264.0.0&type=5)**  
    To get the correct pricing for each insurance product, assign a rating procedure to each root product spec.
- **[Specify Rating Procedure on Child Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_specify_rating_procedure_on_child_product_specs.htm&release=264.0.0&type=5)**  
    To use unique pricing for insured items and insured parties within a root product's hierarchy, assign a rating procedure to a child product spec.
- **[Map Rating Inputs to Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_map_rating_inputs_to_attributes_610435.htm&release=264.0.0&type=5)**  
    Map each input required by your rating procedure must be mapped to an attribute in the product to be rated.
- **[Map Rating Outputs on Product Simulator](https://help.salesforce.com/s/articleView?id=ind.insurance_map_rating_outputs_on_product_simulator_610512.htm&release=264.0.0&type=5)**  
    The best place to map your rating output variables is on the Simulate tab on the root product page. You can see each of the coverages in a list under Rating Outputs in the Simulate tab.
- **[Set Instance and Root Product Premium Formulas on Simulator](https://help.salesforce.com/s/articleView?id=ind.insurance_set_instance_and_root_product_premium_formulas_on_simulator_610533.htm&release=264.0.0&type=5)**  
    Make sure your insurance product premiums take optional coverages into account by using rating procedures for coverages in combination with formulas on the root product Simulate tab.