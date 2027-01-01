---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3594d555195817b5465ff1a3e13bacb27cc52e283c47b7da70950c722a52f8dd
title: Map Rating Outputs on Product Simulator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_map_rating_outputs_on_product_simulator_610512.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_map_rating_outputs_on_product_simulator_610512.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 262eae69e1a0d3ffd3546f5af4cf38bc4f7fab838200bfc2fd0dfc79af3ab62e
description: The best place to map your rating output variables is on the Simulate tab on the root product page. You can see each of the coverages in a list under Rating Outputs in the Simulate tab.
products:
  - Insurance
release: "264"
---
# Map Rating Outputs on Product Simulator

The best place to map your rating output variables is on the Simulate tab on the root product page. You can see each of the coverages in a list under Rating Outputs in the Simulate tab.

If your rating procedure is an expression set, the expression set publishes the output variables as dropdowns to the Simulate tab fields. You can use the dropdowns to map the output variables. Verify that the correct output variable corresponds to each coverage.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The Simulator uses published associated rating procedure inputs and outputs to populate picklists and verify mappings. If a mapping does not match, it will not show up on the Simulator.

If your rating procedure is an Integration Procedure, you must enter the output variables for each coverage.

Here's what the output mappings look like on the root product Simulator tab:

![Output mappings on the root product Simulator tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/mapratingsmapoutvariable.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If you have Integration Procedures from earlier releases, you can use calculation matrices and calculation procedures instead of lookup tables and expression sets.

Coverage output mappings are stored on the product's child item record.

Keep in mind that:

- We recommend that you define the rating outputs mapping on the Simulate tab of the root product instead of on the child spec itself. Why? It ensures that the rating output mapping defined in the product child item record can be used by rating procedures.
- For coverages, use the Pricing Source Mapping field and not Pricing Formula for mapping outputs. Using the Pricing Formula field to map outputs causes errors in the rating procedure execution.
- You can't use a split-limit attribute as a rating output.
- `InsProductService:rePriceProduct` and `InsProductService:getRatedProducts` verify that attributes used as rating output for an insurance product are defined in rating procedures for that product. To use attributes as rating output, assign a rating procedure to the root product spec if one isn't assigned already. Make sure this rating procedure includes the correct rating output attribute mappings.