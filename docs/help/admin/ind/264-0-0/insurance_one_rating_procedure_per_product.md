---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a841363738a3ffd99398e7e4997b29cc8e593333711365f8e3bdd9bad6d2252
title: One Rating Procedure per Product for getRatedProducts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_one_rating_procedure_per_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_one_rating_procedure_per_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aef151c142c75f32ce029b490fa7f3bdb5529f0295d6e7c1564501c6adcbc787
description: Format InsProductService:getRatedProducts userInputs for products that use a single rating procedure per root product.
products:
  - Insurance
release: "264"
---
# One Rating Procedure per Product for getRatedProducts

Format `InsProductService:getRatedProducts userInputs` for products that use a single rating procedure per root product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

For most products that use multiple rating procedures in the product hierarchy or multiple specs in any level of the hierarchy, you format input JSON differently. See [Multiple Rating Procedures per Product or Multiple Specs at Any Level for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_multiple_rating_procedures_per_product_or_multiple_specs_at_any_level.htm&release=264.0.0&type=5 "Format InsProductService:getRatedProducts userInputs for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.").

Products configured before Winter '23 release 240.22 can have multiple child specs in a given level of the hierarchy, no grandchild specs, and only one rating procedure at the root level. For these products, use the same `userInputs` format as you did in earlier releases.

To prevent errors, run the service with only one type of `userInputs` format at a time.

`InsProductService: getRatedProducts` looks for a `userInputs` key in the input JSON. This object contains the inputs needed by the rating procedure as mapped in the attributes of the product, including its associated coverage specs, insured item specs, insured party specs, and rating fact specs. This object also includes all input parameters needed by the rating procedure to do its calculations. If attributes mapped for rating aren't included in the object, the service uses defaults set by the product administrator.

For any product, you can get the target format for the `userInputs` object from the service listing in the API tab of the product view. You can copy this JSON in a transform Data Mapper to transform user inputs to the desired format for rating. The object keys are in the form `"<ProductCode>.<AttributeCode>"` where the ProductCode is the code of the product or the product code of associated coverage specs, insured item specs, or rating facts.

For example, a business owner's policy typically rates an insured item, the property, for its property coverage. This example uses the property coverage product code `busProperty`.

```json
{
  "userInputs": {
    "busProperty.ageBusiness": 10,
    "busProperty.yearWiring": 2000,
    "busProperty.yearRoof": 2000,
    "busProperty.yearPlumbing": 2000,
    "busProperty.yearBusiness": 2000,
    "busProperty.yearBuilding": 2000,
    "busProperty.bldgSprinker": true,
    "busProperty.SIC": "5251",
    "busProperty.protectionClass": 4,
    "busProperty.bldgFrame": "Superior",
    "busProperty.bldgAlarm": "Central",
    "busProperty.ageBuilding": 40
  }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

An alternate approach is to define a Data Mapper transform that maps the data that's passed into the input JSON into the form the service needs. This Data Mapper's output JSON is the `userInputs` JSON defined in the product view API tab. To set up the service to use the Data Mapper, set the `preTransformBundle` option to the name of the Data Mapper.