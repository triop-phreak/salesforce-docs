---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a813270ef25c15dda646e5f6b6603344764ff4a3d8fabe7b0d76bf98a5cff3f2
title: Watercraft Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_watercraft_rating_514632.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_rating_514632.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3baf372ad95beb20b6a78ab9015aa444021cc47094e00fc0f4b0b01061caa594
description: "When we quote and endorse the Marine product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vessels, and total premium. The service does the following to price the product:"
products:
  - Insurance
release: "264"
---
# Watercraft Rating

When we quote and endorse the Marine product, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages, vessels, and total premium.  The service does the following to price the product:

1. Pulls data from the user input to form the rating input data.
2. Calls the rating procedure and uses the rating input data to calculate the coverage prices.
3. Takes the coverage price data returned by the rating procedure, then inserts it into the product model.
4. Rolls up the coverage prices to the vessels using the vessels pricing formula.
5. Rolls up the coverage prices for the policy-level coverages calculated using the policy-level pricing formula.
6. Rolls up the vessel prices and the policy-level coverage prices to the total (quoted) premium price.

Here's what that looks like:

![Illustrates the rating workflow for the Marine root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___product_pricing.png)

The rating procedure we use is the Marine\_Rating Integration Procedure. It calculates the coverage prices for the Marine product. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls this rating procedure to calculate the price for that quote.

Each insurer defines how they will calculate prices for their insurance products. You can use our example as a guide as you decide how to create your own insurance rating procedure.

To learn the basics about Vlocity Insurance rating procedures for pricing insurance products, see Rating Procedures.

## Rating Input

To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The Marine product includes a Vessel insured item spec as the primary multi-instance item that watercraft policies will insure. You can create quotes for multiple vessels.

Some of the coverages in the model are children of the Vessel insured item spec. This way, these coverages can be configured separately for each vessel.

![Illustrates the high-level product model for the Marine root product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___marine_product_model.png)

To learn more about this product model, see [Watercraft Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_watercraft_product_model_513979.htm&release=264.0.0&type=5 "The product model underpins all the business processes used in the Watercraft line of business. The name of this product model is Marine.").

Below is an example of the Marine product quoted for two vessels.

![Illustrates the quoting workflow for two vessels.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___input_json.png)

Here's what the high-level input JSON structure looks like for this example:

```
{
	"input_2": [{
			"ProductCode": "miMarine",
			"parentProdKey": "01t3i000000VRcPAAW",
			"ProductName": "Marine",
	  
			-- --Vessel and operator details-- -- -- -- -
	  
			"productKey": "01t3i000000VRcPAAW",
			"wiVessel.instanceKey": "1960 Century Resorter Fly-By"

		},
		{
			"ProductCode": "miMarine",
			"parentProdKey": "01t3i000000VRcPAAW",
			"ProductName": "Marine",
			"productKey": "01t3i000000VRcPAAW",
		  
			-- --Vessel and operator details-- -- -- -- -
		  
			"wiVessel.instanceKey": "1972 Chris-Craft Commander Rathskeller"
		}
	]
}
```

## Rating Procedure

Here's how the Marine rating procedure rates these things at the highest level:

![Illustrates a high-level workflow of the Marine rating procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___rating_ip.png)

## wc2-Watercraft

This calculation procedure rates the vessels to be insured. Here's how it works at a high level:

![Illustrates how the wc2-Watercraft calculation procedure works.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___driver_calculationa.png)

Here's what the calculation looks like in detail:

![Illustrates the calculation performed by the wc2-Watercraft calculation procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___driver_calculation_2a.png)

This calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

The meat of the calculation procedure is its calculation steps. Here's what each step of the wc2-Watercraft calculation procedure does:

1. Calculates the premium of the coverages for the vessel to be insured.
2. Does a matrix lookup to get the hull class, liability class, and minimum premium values based on the vessel's hull type.
3. Does a matrix lookup to get the hull premium deductible values based on the vessel's hull class and value.
4. Calculates the value of hull physical damage based on interpolation.
5. Calculates the premium for the hull physical damage.
6. Does a matrix lookup for the rate classification of a sail boat.
7. Does a matrix lookup for the rate classification of a cruiser.
8. Calculates the standard length for a cruiser based on inputs calculated in prior steps.
9. Calculates the standard length for a sailboat based on inputs calculated in prior steps.
10. Calculates devLength.
11. Calculates the adjusted premium for hull physical damage after taking into consideration the value of devLength where devLength is greater than zero.
12. Calculates the adjusted premium for hull physical damage after taking into consideration the value of devLength where devLength is less than or equal to zero.
13. Calculates the adjusted premium for hull physical damage where wc2-HullPremium is N.
14. Does a matrix lookup to get the value of deductible factors for the hull.
15. Calculates the net premium for hull physical damage based on the deductible factor, the adjusted premium for hull physical damage, and the minimum premium for the hull class, which were obtained in previous steps.
16. Does a matrix lookup for the rate factor for the marine outboard motor.
17. Calculates the premium for the outboard motor based on the value of the outboard motor and the rate factor for the outboard motor, which was obtained in a previous step.
18. Does a matrix lookup for the rate factor for the dinghy.
19. Calculates the premium for the dinghy based on the value of the dinghy and the rate factor for the dinghy, which was obtained in a previous step.
20. Does a matrix lookup for the rate factor for the trailer.
21. Calculates the premium for the trailer based on the value of the trailer and the rate factor for the trailer, which was obtained in a previous step.
22. Calculates the deductible value of the electronic equipment based on the hull class.
23. Does a matrix lookup for the deductible rate based on the deductible value of the electronic equipment, which was obtained in a previous step.
24. Calculates the premium for electronic equipment based on the deductible rate obtained in a previous step.

Calculation Matrices

The following calculation matrices are called by wc2-Watercraft:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121474e365">
              <p style="margin-bottom:0;">Calculation Matrix Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121474e371">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-HullClass</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p>Handles data about the hull type.</p>
              <p style="margin-bottom:0;">Takes a text input. Returns text outputs for the hull class, liability class, and minimum premium.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-HullPremium</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p>Handles data about the hull type and value.</p>
              <p style="margin-bottom:0;">Takes text and numeric range inputs. Returns text and numeric outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">Sail-SLDF</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p>Determines the rate classification for vessels of type sail boat.</p>
              <p style="margin-bottom:0;">Takes a numeric range input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">Cruiser-SLDF</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p>Determines the rate classification for vessels of type cruiser.</p>
              <p style="margin-bottom:0;">Takes a numeric range input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-DeductibleFactors</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p>Handles the points on the driver's record, entered by a customer.</p>
              <p style="margin-bottom:0;">Takes text and percentage inputs. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-OutboardMotorRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p style="margin-bottom:0;">Gives the rate for the outboard motor coverage based on the outboard motor deductible selected. Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-DinghyRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p style="margin-bottom:0;">Gives the rate for the marine dinghy coverage based on the dinghy deductible selected. Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-TrailerRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p style="margin-bottom:0;">Gives the rate for the trailer coverage based on the trailer deductible selected. Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e365 ">
              <p style="margin-bottom:0;">wc2-EEDeductibleRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e371 ">
              <p style="margin-bottom:0;">Gives the rate for the electronic equipment coverage based on the deductible selected and the cruiser&nbsp;classification of the vessel. Takes text and numeric inputs. Returns a numeric output.</p>
            </td>

          </tr>
        </tbody>
      </table>

## wc2-WatercraftPolicyLevel

This calculation procedure rates the policy-level coverages. Here's how it does that at a high level:

![Illustrates the rating procedure flow for wc2-WatercraftPolicyLevel calculation procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/watercraft_rating_process_diagrams___rating_ip3.png)

It includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

The meat of the calculation procedure is its calculation steps. Here's what each step of the wc2-WatercraftPolicyLevel calculation procedure does:

1. Does a matrix Lookup to get the hull class, liability class, and minimum premium values based on the vessel's hull type.
2. Calculates the liability rating type based on the liability class.
3. Calculates the liability rate based on the liability limit, the liability rating type, and the number of vessels.
4. Calculates the liability premium.
5. Calculates the premium for longshoremen's and harbor workers' compensation. Here, this is set to zero.
6. Calculates the premium for accidental fuel spill coverage. Here, this is set to zero.
7. Does a matrix lookup for the paid crew liability rate.
8. Calculates the premium for the paid crew liability coverage based on the paid crew liability rate.
9. Calculates the medical payment rating type based on the liability class.
10. Does a matrix lookup for the medical payment rate based on the medical payment rating type and the medical payment limit.
11. Calculates the medical payment premium based on the medical payment rate.
12. Does a matrix lookup for the uninsured boaters rate based on the uninsured boaters limit.
13. Calculates the premium for the uninsured boaters coverage based on the uninsured boaters rate.
14. Does a matrix lookup for the personal effects rate based on the personal effects limit.
15. Calculates the premium for the personal effects coverage based on the personal effects rate.
16. Does a matrix lookup for the commercial towing rate.
17. Calculates the premium for the commercial towing coverage based on the commercial towing rate.
18. Does a matrix lookup for the hurricane protection rate.
19. Calculates the premium for the hurricane protection coverage based on the hurricane protection rate.
20. Calculates the premium for additional insured items based on the number of additional insured items and the additional insured items rate.
21. Calculates the premium for NavTerrEndorsements. Here, this is set to zero.
22. Calculates the premium for port risks coverage. Here, this is set to zero.

Calculation Matrices

The calculation matrices called by wc2-WatercraftPolicyLevel are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121474e715">
              <p style="margin-bottom:0;">Calculation Matrix Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121474e721">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-HullClass</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the hull type.</p>
              <p style="margin-bottom:0;">Takes a text input. Returns text outputs for the hull class, liability class, and minimum premium.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-WatercraftLiabilityRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the number of vessels to be insured, the liability rating type and the liability limit.</p>
              <p style="margin-bottom:0;">Takes a range, text, and numeric values as input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-PaidCrewLiabilityRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the paid crew liability.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-MedPayRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the medical payment limit.</p>
              <p style="margin-bottom:0;">Takes text and numeric inputs. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-UninsuredBoaterRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the uninsured boater limit.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-PersonalEffectsRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the personal effects limit.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-CommercialTowingRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the commercial towing limit.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e715 ">
              <p style="margin-bottom:0;">wc2-HurricaneProtectionRates</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121474e721 ">
              <p>Handles data about the hurricane protection limit.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a numeric output.</p>
            </td>

          </tr>
        </tbody>
      </table>

You can (and probably will) make changes to these calculation matrices to reflect the ratings for your auto insurance products.

To learn how to work with calculation matrices, see [https://help.salesforce.com/s/articleview?id=xcloud.os\_calculation\_matrices.htm&type=5](https://help.salesforce.com/s/articleview?id=xcloud.os_calculation_matrices.htm&type=5).

## Pricing Formulas

After the rating procedure returns the coverage prices, Vlocity uses the product model pricing formulas to roll up the prices. On the product model, the premium per vessel is calculated, the total premium for policy-level coverages is calculated, and then the total policy premium is calculated.

Here's what that looks like:

![Illustrates the pricing workflow for Multi Auto.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_autoratingtotalpricecalc_toplevel.png)

This happens on the Simulate tab of the product model. On the Watercraft product model's Simulate tab, you'll see the Rating Inputs and Rating Outputs mapped from the rating procedure. To learn how to do this, see [Map Ratings to Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5 "After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.").

Under the Rating Output section of the Simulate tab, the formula to calculate the per-vessel premium is in the **Vessel** > **Total Pricing Formula** field. The Vessel Total Pricing Formula is:

NetPremHullPD + premiumOutboardMotor + premiumDinghy + premiumTrailer + premiumEEDeductible

The formula total policy premium for this product is in the **Marine** > **Total Pricing Formula** field. The Marine Total Pricing Formula is:

SUM(NetPremHullPD + premiumOutboardMotor + premiumDinghy + premiumTrailer + premiumEEDeductible) + premiumWCLiability + premiumLHWComp + premiumSpillCoverage + premiumPaidCrewLiability + premiumMedPay + premiumUB + premiumPE + premiumCommercialTowing + premiumHurricanProtection + premiumAdditionalInsured + premiumNavTerrEndorsement + premiumPortRisks

## Next Steps

After you've gotten a look at the rating procedure, go to the Marine product model and try [simulating the rating procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5 "After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.") that's mapped to the product model.

Then you can go on to the [quote flows](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_business_process_omnistudio.htm&release=264.0.0&type=5 "We've created a bunch of business processes for you to examine, use as examples, and extend to create your own business processes for auto insurance in Vlocity.") to see how the Watercraft Application rates products for quotes.

- **[Calculation Procedures](https://help.salesforce.com/s/articleView?id=ind.insurance_calculation_procedures_514679.htm&release=264.0.0&type=5)**  
    The Marine rating procedure calls the following calculation procedures: