---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 369e36787788388be0652bcdb613fb4b06ddfef3f7ffe013851c8f99f05bbfd5
title: Calculation Steps in a Rating Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_calculation_steps_in_the_integration_procedure_610647.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_calculation_steps_in_the_integration_procedure_610647.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 889fcc6467b9773b110e1f1f670f0da6f828a4536d76b43b99d8048c28256f46
description: An Integration Procedure that rates an insurance or health product includes at least one Expression Set Action, or it includes a Remote Action that calls the third-party rating engine you use to rate products.
products:
  - Insurance
release: "264"
---
# Calculation Steps in a Rating Integration Procedure

An Integration Procedure that rates an insurance or health product includes at least one Expression Set Action, or it includes a Remote Action that calls the third-party rating engine you use to rate products.

An Expression Set Action calls an existing expression set and passes it the input JSON so it can do its part to calculate the rating.

To make this work, set up the following Remote Properties:

- **Remote Class**: namespace.PricingMatrixCalculationService
- **Remote Method**: calculate
- **Configuration Name**: calculationProcedureName
- **Remote Option**
    
    - **Key**: includeInputKeys
    - **Value**: productKey,parentProdKey
- **Remote Option**
    
    - **Key**: includeInputs
    - **Value**: true

With these options and values, the expression set (or third-party calculation engine) can return the `productKey` and `parentProdKey` in the output.

![Expression Set Action with Remote Properties highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/ratingipcalcactionconfig2.png)