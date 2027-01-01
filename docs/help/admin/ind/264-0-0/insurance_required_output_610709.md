---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99bae16c37a9f37cd371edb6fc56f186f597b2b4ae56cbc1533c96a554159296
title: Required Output in a Rating Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_required_output_610709.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_required_output_610709.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fed71adecb9111844a5e78d1fdde14a9b557cf0bea21f0f2e5953f429d523359
description: The output of your rating Integration Procedure needs to follow the same structure as expression set output.
products:
  - Insurance
release: "264"
---
# Required Output in a Rating Integration Procedure

The output of your rating Integration Procedure needs to follow the same structure as expression set output.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you use a third-party rating engine, you transform the rating data received from it into the structure of expression set output.

Here's an example of the output JSON from an expression set.

```
{
  "output": [
    {
      "calculationResults": [
        {
          "totalPremium": 1752.24,
          "premEmployeeAuto__premEmployeeAuto": 51,
          "premRentalCar__premRentalCar": 52,
          "premSignage": 30.65,
          "premElectronicMedia": 42.25,
          "premValuePapers": 26.5,
          "premAR": 6.9,
          "premEmpFraud": 43.94,
          "premTenantLiability__premTenantLiab": 98,
          "premGenLiab__premGenlLiab": "356",
          "basePremium": 1045,
          "rateBusProperty__ratePersonalProperty": 867,
          "rateSICCategory__rateBase": 603,
          "bopDeductible__factorDeductible": 0.95,
          "ratePropertyValue__factorPropertyValue": 1.1,
          "bopBldgSprinkler__factorSprinkler": 0.75,
          "bopBldgFrame__factorFrame": 0.971,
          "bopBldgAge__factorBldgAge": 1.05,
          "bopPoints__factorPoints": 0.89,
          "ID": "input"
        }
      ],
      "aggregationResults": {}
    }
  ]
}
```

Aggregation rating data must be in its own node, which includes the aggregate values. Put calculation results in a list of values that represent the prices for each insured item rated.

The output of the Integration Procedure must be structured like this:

- The `productKey` and `parentProdKey` must be included, the same as for all calculation result nodes.
    
    The service calling the rating procedure can have more than one product rated at root and/or child level. These two keys put the correct rating with the right product at the right level.
- For multi-instance products, each instance of a rated product (that has a unique instance key) must include the rating (price) in that instance's node.
- Prices calculated across multiple instances must be in the aggregate node.

This example highlights the `parentKey`, `parentProdKey`, and instance key, along with calculated premiums for coverages.

![Output JSON from an expression set with calculated premiums for coverages highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/ratingoutputjson.png)