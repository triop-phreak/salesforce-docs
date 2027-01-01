---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cd16bac003a40286c63836ffb56c8029e18e9809d04f36cbea7b8d4a72166de
title: Map Rating Inputs to Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_map_rating_inputs_to_attributes_610435.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_map_rating_inputs_to_attributes_610435.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ceace8d44c3a6353b2e639c61f7df3363a36fdbd4be154b4bca2d344490baf2
description: Map each input required by your rating procedure must be mapped to an attribute in the product to be rated.
products:
  - Insurance
release: "264"
---
# Map Rating Inputs to Attributes

Map each input required by your rating procedure must be mapped to an attribute in the product to be rated.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip

Map inputs to attributes associated with child specs first. Then associate those child specs with a root product spec. This lets all root products that use some of the same coverages, insured items, and insured parties use the same mapped rating inputs.

1. On the Product list page, find and open the child spec detail page you want to map ratings inputs to. Your child spec can be a coverage spec, insured item spec, or insured party spec.
2. Select an attribute to map.
3. In the right panel, select **Rating**.
4. Under **Rating Type**, select Input.
5. Under **Rating Input**, enter the variable name from the rating procedure that maps to this attribute.
6. Click **Update** at the top of the right panel.
    
    Repeat these steps to map each input variable to an attribute you need to be rated on each coverage spec, insured item spec, and insured party spec.

After you map the rating input, verify the mapping. If necessary, change rating inputs mappings.

- **[Verify Rating Input Mappings](https://help.salesforce.com/s/articleView?id=ind.insurance_verify_rating_input_mappings_610470.htm&release=264.0.0&type=5)**  
    After you map rating inputs to attributes, make sure input variables look right on the product spec.
- **[Change Rating Inputs Mappings](https://help.salesforce.com/s/articleView?id=ind.insurance_change_rating_inputs_mappings_610491.htm&release=264.0.0&type=5)**  
    Change the way rating inputs are mapped to attributes as needed.