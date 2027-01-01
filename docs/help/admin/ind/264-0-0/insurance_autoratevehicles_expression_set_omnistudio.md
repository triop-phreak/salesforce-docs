---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3825f840c169970be52c361db4a33f9a44a74b7a6d933d31a833b4babd584210
title: autoRateVehicles Expression Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_autoratevehicles_expression_set_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_autoratevehicles_expression_set_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd2ee3f2b361e91dc7b40de83f7e1b364666416620a703f85acee3acf469675
description: This expression set rates all vehicles to be insured.
products:
  - Insurance
release: "264"
---
# autoRateVehicles Expression Set

This expression set rates all vehicles to be insured.

![The Expression Set flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-352a6fd5-99da-397c-b195-362e7febd886-en.png)

It includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific lookup table matrices.

We expect that you'll create your own expression set to rate vehicles for your auto insurance products. You can use autoRateVehicles as a model, and make changes to it so you can see how expression sets work.

To learn more about creating and editing expression set in general, see [Build your Expression Set](https://help.salesforce.com/s/articleview?id=sf.build_exp_set.htm&type=5).

The meat of the expression set is its calculation steps. Here's what each step of the autoRateVehicles expression set does:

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

- **[autoRateVehiclesLookup Tables](https://help.salesforce.com/s/articleView?id=ind.insurance_autoratevehicleslookup_tables_omnistudio.htm&release=264.0.0&type=5)**  
    The autoRateVehiclesLookup expression set uses lookup tables to identify ratings for your auto insurance products. You can modify these lookup tables to reflect your ratings.