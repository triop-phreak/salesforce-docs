---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53aa256ed6a4f36ed87eb7f5eb04f01b2fa53e24dbf7ac05ff97769fad429207
title: Verify Rating Input Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_verify_rating_input_mappings_610470.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_verify_rating_input_mappings_610470.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13373dfb1799d8e09466231100e84bb3760d45e0c7c74ba3d66fea5e372cf2c1
description: After you map rating inputs to attributes, make sure input variables look right on the product spec.
products:
  - Insurance
release: "264"
---
# Verify Rating Input Mappings

After you map rating inputs to attributes, make sure input variables look right on the product spec.

Go to the root product spec and click the Simulate tab. For all inputs that you mapped from an expression set, the **Input Mapping** displays the input variable you mapped. Default values defined for these inputs appear in the Simulate Values column.

![Input mappings on the root product Simulator tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/map_ratings_mapinputvariable.png)

If you mapped inputs from an Integration Procedure, they don't appear in the simulator. You must type in both the input variable and the value you want to use for the simulation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you have Integration Procedures from earlier releases, you can use calculation matrices and calculation procedures instead of lookup tables and expression sets.