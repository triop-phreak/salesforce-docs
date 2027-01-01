---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dac0f4c763bac0bfeaf6d680cc57b50cd3fe79b3c8ed2bd3e800246c3244eca8
title: Rating Procedure for Commercial Auto
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rating_procedure_for_commercial_auto_reference_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rating_procedure_for_commercial_auto_reference_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73c1114aea163b5e8db383f59736f7782f236007396ec2c53e29fded24b255ac
description: "To rate the Commercial Auto insurance product, we use this Integration procedure:"
products:
  - Insurance
release: "264"
---
# Rating Procedure for Commercial Auto

To rate the Commercial Auto insurance product, we use this Integration procedure:

- Type/SubType - Rating/CommercialAuto
- Integration Procedure Name - CommercialAutoRating

Here's what the actual CommercialAutoRating Integration Procedure looks like:

![Illustrates the Integration Procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-6aee010c-5ea5-25e1-840d-777419da664f-en.png)

While you'll create your own integration procedure to rate your auto insurance products, you can look at and test out the structure of this one to see how it works. You can model your own Integration Procedure on this one if it works for you.

The Integration Procedure comprises of `rateCommercialAuto` expression set action that rates vehicles by calling the `autoRateCommercialVehicles` expression set.

The following remote options are set:

- Key: includeInputKeys
    
    Value: autoVehicle.instanceKey,location.instanceKey,productKey,parentProdKey
    
    What it does: This option specifies the keys to include from the input set into the output sets of the calculation results. These keys are later used to identify the correct set of calculation results by the aggByKey option as well as in the subsequent steps of this Integration Procedure.
- Key: includeInputs
    
    Value: true
    
    What it does: Turns on the code that pulls the instance keys specified by the includeInputKeys option.
- Key: aggByKey
    
    Value: autoVehicle.instanceKey
    
    What it does: Uses the autoVehicle.instance key InputKey in the calculation results sets to determine the sets to run aggregation steps on.

We expect that you'll create your own expression sets to rate vehicles for your auto insurance products. You can use `autoRateCommercialVehicles` as a model, and make changes to it so you can see how expression sets work.

1. Does a matrix lookup on the value of the car.
2. Does a matrix lookup on the car symbol.
3. Does a matrix lookup on the year of the car.
4. Does a matrix lookup to see if the car uses alternative fuel.
5. Does a matrix lookup to see whether the car has stability controls.
6. Does a matrix lookup to see whether the car has anti-theft protection.
7. Does a matrix lookup to see whether the car has anti-lock brakes.
8. Calculates the Bodily Injury & Property Damage.
9. Calculates the Uninsured Motorist.
10. Calculates the Medical payments.
11. Calculates the CCD.
12. Calculates the Collision.
13. Does a matrix lookup for the Collision deductible.
14. Does a matrix lookup for the Uninsured Motorist.
15. Does a matrix lookup for the Medical payment limit.
16. Does a matrix lookup for a Bodily Injury & Property Damage.
17. Does a matrix lookup to get the CCD deductible.
18. Calculates the Bodily Injury & Property Damage coverage premium.
19. Calculates the premium for Uninsured Motorist coverage.
20. Calculates the Medical payments premium.
21. Calculates the premium for CCD coverage.
22. Calculates the premium for Collision coverage.
23. Calculates the premium for Rental Car coverage.
24. Calculates the Commercial Auto premium.

To learn how to work with expression sets, see [Expression Sets](https://help.salesforce.com/s/articleview?id=ind.expression_sets.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Before activating your expression set, run simulations with default and custom test input variables. Different decision matrices or sub expression versions called in an expression set version can have different start date time and end date time values. Test different versions by changing the Effective Date value. If the expression set doesn't work as expected, edit the elements and resimulate. When you're satisfied, activate the expression set. For more information, see [Simulate and Activate Your Expression Set Version](https://help.salesforce.com/s/articleview?id=ind.simulate_and_activate_the_expression_set.htm&type=5).

`autoRateCommercialVehicles` includes an aggregation step that calculate aggregated premiums per vehicle. This step calculates the sum of all the Commercial Auto premiums calculated from each run of the calculation steps.