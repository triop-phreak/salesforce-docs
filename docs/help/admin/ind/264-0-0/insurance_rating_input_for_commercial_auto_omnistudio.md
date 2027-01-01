---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08e4f92196cce791aa2879e917ffe1e1911b5e08f049697a28268c5d5ac8868
title: Rating Input for Commercial Auto
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rating_input_for_commercial_auto_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rating_input_for_commercial_auto_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a06b8d0caf8fae0b2690ab5150b637d3211f46bfa357f1fd94ea64cf90c59d
description: To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Commercial Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.
products:
  - Insurance
release: "264"
---
# Rating Input for Commercial Auto

To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Commercial Auto product includes a Vehicle insured item spec as the primary multi-instance item that auto policies will insure. You can create quotes for multiple vehicles.

The Driver insured party spec is a child of the Vehicle Insured Item spec, which lets a vehicle have multiple drivers.

All coverages in the model are children of the Vehicle insured item spec. This way, each vehicle quoted can have its own separately configured coverages.

![Illustrates the product model for the Multi Auto root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/express_multiautoproductmodel.png)