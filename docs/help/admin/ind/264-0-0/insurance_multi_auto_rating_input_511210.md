---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13151ac14aa1077c27b80cdd1fc1e7be57bbdbb1509f86f0ca6a022960d7b551
title: Multi Auto Rating Input
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_auto_rating_input_511210.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_input_511210.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5b1baf889f7bc22940c62a26801048b5044fb39c9e19769a3c78acd81bb5c7b
description: To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.
products:
  - Insurance
release: "264"
---
# Multi Auto Rating Input

To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.

The Driver insured party spec is a child of the Vehicle Insured Item spec, which lets a vehicle have multiple drivers.

All coverages in the model are children of the Vehicle insured item spec. This way, each vehicle quoted can have its own separately configured coverages.

![Illustrates the high-level product model for the Multi Auto root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/express_multiautoproductmodel.png)

To learn more about this product model, see [Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_510402.htm&release=264.0.0&type=5 "The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely Multi Auto and Commercial Auto.").

Below is an example of the Multi Auto product quoted for two vehicles, a 2016 BMW 3 Series and a 2017 Honda Odyssey. This quote includes three drivers: Roger Moore, Mary Moore, and John Moore. Roger Moore and Mary Moore are drivers on the 2016 BMW 3 Series. Mary Moore and John Moore are drivers on the 2017 Honda Odyssey.

![Illustrates an example of the Multi Auto product quoted for two vehicles.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/express_multiautodiagram.png)

When forming the rating inputs for this multi-instance hierarchy, the service passes all the vehicle\\driver combinations to the rating procedure. In this case, the rating input data includes the four combinations below.

Each of these four sets of data includes vehicle-specific coverage attributes. Here's what the high-level input JSON structure looks like for this example:

![Illustrates the four sets of data that include vehicle-specific coverage attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/express_multiautoratingsets.png)

![Illustrates the high-level input JSON structure for vehicle-specific coverage attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/auto_inputjson.png)