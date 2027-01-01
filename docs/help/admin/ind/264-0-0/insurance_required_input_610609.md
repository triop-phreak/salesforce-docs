---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ce1aae6f0232bfd18d73331001671909e140a1af5581edc4bb5f5a7cbc3c959
title: Required Input in a Rating Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_required_input_610609.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_required_input_610609.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d33290061ab2554da8184d576ce0741e39ee56805b51614f867c4bd0fb08e86f
description: Each input JSON node in a rating Integration Procedure must include parentProdKey and productKey. These two keys carry over as input to the expression sets called by this Integration Procedure.
products:
  - Insurance
release: "264"
---
# Required Input in a Rating Integration Procedure

Each input JSON node in a rating Integration Procedure must include `parentProdKey` and `productKey`. These two keys carry over as input to the expression sets called by this Integration Procedure.

Also, the input variables coming into the Integration Procedure need to map correctly to the input variables of the expression set that this Integration Procedure calls in the calculation step. The expression set needs these input variables to run correctly.

Fun fact: expression set input variables don't correspond directly to attributes on a product model. Instead, they correspond to the Rating Input Mapping that's configured on the attribute in the product model.

Now let's look at an example that shows the flow from product model to expression set to Integration Procedure.

Here's a product model. In it, the `Value` (**Attribute Code** = `avValue`) has the **Rating Input Mapping** set to `carValue`.

![Product with Rating Input Mapping highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/ratingproductratinginputmapping.png)

This is how this input variable appears in an expression set.

![Pricing Setup input variable highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/ratingcpvariable.png)

And here's the input JSON for the Integration Procedure that calls the expression set, with the carValue input variable and the required parentProdKey and productKey highlighted. Both of these required keys must be carried over to the output JSON.

![Input JSON with input variable and required parentProdKey and productKey highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/ratingipinputvariable.png)