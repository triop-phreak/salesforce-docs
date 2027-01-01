---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a218a0e57267fb58bf322ec8737f40d7865abde63b7fbb1702838c21dcff400d
title: autoRateDrivers Expression Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_autoratedrivers_expression_set_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_autoratedrivers_expression_set_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83f5a7e8a7fba71087fafad0cc7d0f788d7458996e93e021f52688e10ba3eff1
description: This expression set rates all drivers to be insured on a per-vehicle basis. That is, it rates each driver attached to each vehicle.
products:
  - Insurance
release: "264"
---
# autoRateDrivers Expression Set

This expression set rates all drivers to be insured on a per-vehicle basis. That is, it rates each driver attached to each vehicle.

![The Expression Set flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-4c2cc6f1-053b-ebb3-cdd6-f03b81bbb234-en.png)

Here's what the autoRateDrivers calculation looks like in detail:

![What the autoRateDrivers calculation looks like in detail.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-437dfbae-f602-94b1-10e7-9a3e8a2563cc-en.png)

Some drivers are rated more than once by this expression set.

This expression set includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific lookup table matrices.

We expect that you'll create your own expression set to rate drivers for your auto insurance products. You can use autoRateDrivers as a model, and make changes to it so you can see how expression set work.

To learn more about creating and editing expression set in general, see [Build your Expression Set](https://help.salesforce.com/s/articleview?id=sf.build_exp_set.htm&type=5).

The meat of the expression set is its calculation steps. Here's what each step of the autoRateDrivers expression set does:

1. Calculates the driver's age.
2. Calculates the driver's years of driving experience.
3. Calculates the number of points the driver has on their license.
4. Does a Matrix Lookup to determine whether the driver is a good student.
5. Does a Matrix Lookup to determine whether the driver is a safe driver.
6. Does a Matrix Lookup to get values for the driver class (demographic info).
7. Does a Matrix Lookup to get values based on the driver's points.
8. Does a Matrix Lookup to get values based on whether the driver is a safe driver.
9. Calculates a value for the driver's bodily injury & property damage coverage.
10. Calculates a value for the driver's uninsured motorist coverage.
11. Calculates a value for the driver's medical payment coverage.
12. Calculates a value for the driver's comprehensive coverage.
13. Calculates a value for the driver's collision coverage.

- **[Aggregation Steps for autoRateDrivers](https://help.salesforce.com/s/articleView?id=ind.insurance_aggregation_steps_for_autoratedrivers_with_omnistudio.htm&release=264.0.0&type=5)**  
    autoRateDrivers includes aggregation steps that calculate aggregated premiums per driver for specific coverages:
- **[autoRateDrivers Lookup Tables](https://help.salesforce.com/s/articleView?id=ind.insurance_autoratedrivers_lookup_tables_omnistudio.htm&release=264.0.0&type=5)**  
    The autoRateDrivers expression set uses lookup tables to identify drivers.