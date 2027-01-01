---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 455a3803f5055ac9a97248a65409630ea3fdf3f65b660d0a5f78a7aeade4c9ad
title: Multi Auto Rating Input
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_auto_rating_input_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_input_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fe23987f3426d34d82d39f87a4e310630491c7b8360a9e7918a4c20c82c255c
description: To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.
products:
  - Insurance
release: "264"
---
# Multi Auto Rating Input

To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Multi Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.

The Driver insured party spec is a child of the Vehicle Insured Item spec, which lets a vehicle have multiple drivers.

All coverages in the model are children of the Vehicle insured item spec. This way, each vehicle quoted can have its own separately configured coverages.

![Illustrates the product model for the Multi Auto root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-4ba167bf-e1ee-06b8-7caa-c36f374e20d6-en.png)

To learn more about this product model, see [Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_auto_product_model_omnistudio.htm&release=264.0.0&type=5 "The product model underpins all the business processes used in the Auto line of business. This line of business offers two products namely Multi Auto and Commercial Auto.").

Below is an example of the Multi Auto product quoted for two vehicles, a 2016 BMW 3 Series and a 2017 Honda Odyssey. This quote includes three drivers: Roger Moore, Mary Moore, and John Moore. Roger Moore and Mary Moore are drivers on the 2016 BMW 3 Series. Mary Moore and John Moore are drivers on the 2017 Honda Odyssey.

![A Multi Auto Root Product example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-71fcea73-9568-be37-a4ce-8600cef10a91-en.png)

When forming the rating inputs for this multi-instance hierarchy, the service passes all the vehicle\\driver combinations to the rating procedure. In this case, the rating input data includes the four combinations below.

Each of these four sets of data includes vehicle-specific coverage attributes. Here's what the high-level input JSON structure looks like for this example:

![The input JSON example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-75bf46a3-d1ed-4325-eea9-74fede08aa9e-en.png)

![The coverage attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-02dc9b67-dc34-2f1e-3593-a8a29d7559a4-en.png)