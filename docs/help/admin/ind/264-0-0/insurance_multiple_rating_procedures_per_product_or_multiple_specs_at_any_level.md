---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02df1b1d982b9b8f3930f4afa37e534dad0b450620d6b0bc4d7d545b265a39a1
title: Multiple Rating Procedures per Product or Multiple Specs at Any Level for getRatedProducts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_multiple_rating_procedures_per_product_or_multiple_specs_at_any_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_multiple_rating_procedures_per_product_or_multiple_specs_at_any_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aab597ed2fbbffd886c844961910d8d9fc64f926a48800c29dd9e67caec6aac
description: Format InsProductService:getRatedProducts userInputs for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.
products:
  - Insurance
release: "264"
---
# Multiple Rating Procedures per Product or Multiple Specs at Any Level for getRatedProducts

Format `InsProductService:getRatedProducts userInputs` for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Products configured before Winter '23 release 240.22 can have multiple child specs in a given level of the hierarchy, no grandchild specs, and only one rating procedure at the root level. For these products, use the same `userInputs` format as you did in earlier releases. See [One Rating Procedure per Product for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_one_rating_procedure_per_product.htm&release=264.0.0&type=5 "Format InsProductService:getRatedProducts userInputs for products that use a single rating procedure per root product."). Products configured with multiple rating procedures must use `userInputs` described here. The `userInputs` from releases earlier than Winter '23 don't support products configured with multiple rating procedures.

For example, a commercial product that uses unique rating procedures for Location, Building, and Infrastructure has multiple rating procedures in the product hierarchy.

![Diagram of a product structure with rating procedures at two insured item levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_getratedproducts_commercial.png)

A Home Insurance product with more than one piece of art and jewelry insured at a given property has multiple child specs in a single level of the product hierarchy.

![Diagram of a product structure with two insured item specs at the lowest level of the hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_getratedproducts_home.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note To rate products that use a single rating procedure per root product, you format input JSON differently. To prevent errors, run the service with only one type of userInputs format at a time. See [One Rating Procedure per Product for getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_one_rating_procedure_per_product.htm&release=264.0.0&type=5 "Format InsProductService:getRatedProducts userInputs for products that use a single rating procedure per root product.").

`InsProductService: getRatedProducts` looks for a `userInputs` key in the input JSON. Products with ratings at the insured item level have one `userInputs` for each insured item instance, and one separate `userInputs` for the root instance and its coverages.

In the unique `userInputs` with insured item-level details:

- For the insured items related directly to the root product, set `parentInstanceKey` to the product code of the root product.
- For lower-level insured items, set `parentInstanceKey` to the `instanceKey` value of the parent. For example, at a Location called 1 Market Street, there's a Building called Building 100. The `parentInstanceKey` value in `userInputs` for Building 100 is 1 Market Street (`'parentInstanceKey' => '1 Market Street'`).
- Set `instanceKey` to the `instanceKey` value of the insured item. For example, the `instanceKey` value in userInputs for "Building 100" is "Building 100" ('BUILDING.instanceKey' => 'Building 100').
- Include the insured item instance's coverages.

In the separate single `userInputs` with root-level details:

- Set `instanceKey` to the root product's product code.
- Include root-level coverages.
- Set `parentInstanceKey` to an empty string.

For example, a Traveler Insurance product (TRAVEL\_ROOT) covers a TRAVELER (Insured Party), LUGGAGE (Insured Item), and VALUABLES (Insured Item). The root product has accident coverage (TRAVEL\_ACCIDENT), and the child products each have their own coverage (TRAVELER\_HEALTH, LUGGAGE\_LOSS and VALUABLES\_THEFT).

![Diagram of a product structure with coverages at the root level and at multiple insured item levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_traveler_luggage_valuables.png)

## Sample Input JSON

This is an example for the product hierarchy with one instance for each insured item spec or insured party spec.

```json
{
    "userInputs": [
        {
"TRAVEL_ROOT.instanceKey": "TRAVEL_ROOT",
"parentInstanceKey": "",
"TRAVEL_ACCIDENT.FaceAmount": 3000
        },
        {     
"TRAVELER.instanceKey": "John Smith",
"parentInstanceKey": "TRAVEL_ROOT",
"TRAVELER.persName": "John Smith",
"TRAVELER.persIncome": 100000,
"TRAVELER_HEALTH.CoInsurance": 0.2
        },
        {
"LUGGAGE.instanceKey": "Suitcase",
"parentInstanceKey": "John Smith",
"LUGGAGE.valuableName": "Suitcase",
"LUGGAGE.valuableValue": 400,
"LUGGAGE_LOSS.ded_limit_Limit": 400
        },
        {
		
"VALUABLES.instanceKey": "iPad",
"parentInstanceKey": "John Smith",
"VALUABLES.valuableName": "iPad",
"VALUABLES.valuableValue": 600,
"VALUABLES_THEFT.ded_limit_Limit": 400
        },
        {
"VALUABLES.instanceKey": "iPhone",
"parentInstanceKey": "John Smith",
"VALUABLES.valuableName": "iPhone",
"VALUABLES.valuableValue": 800,
"VALUABLES_THEFT.ded_limit_Limit": 400
        }
    ]
}
```

The first JSON node represents `userInputs` for the root product. It specifies the `instanceKey` TRAVEL\_ROOT and the root-level TRAVEL\_ACCIDENT coverage.

The second JSON node represents `userInputs` for the child instance 'John Smith'. It specifies the `instanceKey` 'John Smith', the `parentInstanceKey` TRAVEL\_ROOT, and the child-level TRAVELER\_HEALTH coverage.

The third JSON node represents `userInputs` for the child instance 'Suitcase'. It specifies the `instanceKey` 'Suitcase', the `parentInstanceKey` 'John Smith', and the child-level LUGGAGE\_LOSS coverage.

The fourth JSON node represents `userInputs` for child instance 'iPad'. It specifies the `instanceKey` 'iPad', the `parentInstanceKey` 'John Smith', and the child-level VALUABLES\_THEFT coverage.

The fifth JSON node represents `userInputs` for child instance 'iPhone'. It specifies the `instanceKey` 'iPhone', the `parentInstanceKey` 'John Smith', and the child-level VALUABLES\_THEFT coverage.

Keep in mind that:

1. For each JSON node above, `%ProductCode%.instanceKey` and `parentInstanceKey` are both required.
2. If there are multiple instances of one insured item spec or insured party spec, such as the ‘iPad’ and ‘iPhone’ above, there should be multiple JSON nodes included in the `userInputs`, each with different `instanceKeys`.