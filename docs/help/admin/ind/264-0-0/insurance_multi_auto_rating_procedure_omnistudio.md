---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e643364abd976795375244f0df8672cd0cfc3b0b27d1dc6f40c9574753074a48
title: Multi Auto Rating Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multi_auto_rating_procedure_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multi_auto_rating_procedure_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df80059529223bebfbd48a3a75e4f36020719f758710ec2396570c5658ed6da3
description: A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.
products:
  - Insurance
release: "264"
---
# Multi Auto Rating Procedure

A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.

To learn the basics about Vlocity Insurance rating procedures for pricing insurance products, see [Rating Procedures](https://help.salesforce.com/s/articleView?id=ind.insurance_rating_procedures_super.htm&release=264.0.0&type=5 "Rating procedures make it possible to price insurance products. Set up, map, and implement rating procedures for all your products and plans.").

Here's how the Multi Auto rating procedure rates these things at the highest level:

![Illustrates how the Multi Auto rating procedure rates these things at the highest level.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-564aca90-4fdc-5111-0d66-d0b234435d88-en.png)

- **[Integration Procedure for Multi Auto](https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedure_for_multi_auto_omnistudio.htm&release=264.0.0&type=5)**  
    To rate the Multi Auto insurance product, we use this Integration procedure:
- **[autoRateDrivers Expression Set](https://help.salesforce.com/s/articleView?id=ind.insurance_autoratedrivers_expression_set_omnistudio.htm&release=264.0.0&type=5)**  
    This expression set rates all drivers to be insured on a per-vehicle basis. That is, it rates each driver attached to each vehicle.
- **[autoRateVehicles Expression Set](https://help.salesforce.com/s/articleView?id=ind.insurance_autoratevehicles_expression_set_omnistudio.htm&release=264.0.0&type=5)**  
    This expression set rates all vehicles to be insured.