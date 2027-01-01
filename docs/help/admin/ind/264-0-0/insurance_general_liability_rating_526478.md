---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc55f9f9e1e1a2e02670f6a77139da4738442cdfe23200a4d5ab2954566d906c
title: General Liability Rating
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_general_liability_rating_526478.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_rating_526478.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9d4d5a215008f0ef99fc2376bc32a45f137f89e69b8946d29b8fb68095682c4
description: "When we quote and endorse the General Liability products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:"
products:
  - Insurance
release: "264"
---
# General Liability Rating

When we quote and endorse the General Liability products, our pricing services use the product model data, product rating procedure, and pricing formulas. The services use these components to price the coverages. The services do the following:

1. Pull data from the General Liability product model to form the rating input data.
2. Call the rating procedure and rating input data to calculate the coverage prices.
3. Take the coverage price data returned by the rating procedure, then inserts it into the pricing formula(s) in the product model.
4. Roll up the coverage prices to the total (quoted) premium price.

The rating procedure we use to rate the General Liability is the **Rating\_GeneralLiability** integration procedure. Any time a broker or customer service rep generates a quote for a potential customer, the quote business process calls the rating procedure to calculate the price for that quote.

Each insurer defines how they will calculate prices for their insurance products. This rating procedures provide realistic examples for calculating commercial insurance product prices. You can use our example as a guide as you decide how to create your own business insurance rating procedures.

To learn the basics about Vlocity Insurance rating procedures for pricing insurance products, see Rating Procedures.

## Rating Input

To understand the construction of the rating procedure, you need to understand the form of the input data passed into the procedure. The General Liability product includes the Building and Location insured item specs as the insured items. 

You can modify their respective deductibles. All coverages in these models are associated directly to the root product specs.

To learn more about these product models, see [General Liability Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_product_model_526108.htm&release=264.0.0&type=5 "To understand how the General Liability application works, you need to figure out how the General Liability product is built.").

## Rating Procedure

For General Liability, we use the integration procedure:

- Type/Subtype - Rating/GeneralLiability
- Version - GeneralLiabilityRating

The integration procedure rates the business by calling the **RateGeneralLiability** calculation procedure and passing this key-value pair to it:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211906e134">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211906e140">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211906e146">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d211906e134 ">
              <p style="margin-bottom:0;">includeInputs</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d211906e140 ">
              <p style="margin-bottom:0;">true</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d211906e146 ">
              <p style="margin-bottom:0;">Turns on the code that pulls the instance keys specified by the
                <kbd>includeInputKeys</kbd> option.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

For more information on the **RateGeneralLiability** calculation procedure, see [General Liability Calculation Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_calculation_procedure_526547.htm&release=264.0.0&type=5 "The General Liability calculation procedure rates all the coverages for the quote. This calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.").

## Pricing Formulas

The total policy premium is calculated on the product model. This happens on the Simulate tab of the product model. On the Simulate tab, you see the Rating Inputs and Rating Outputs mapped from the rating procedure. To learn how to do this, see [Map Ratings to Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5 "After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.")

The formula total policy premium for the General Liability product in the **General Liability** > **Total Pricing Formula** field is PolicyPremium.

## Next Steps

After you've gotten a look at the rating procedure, go to the General Liability product model and try [simulating the rating procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5 "After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.") that's mapped to the product model.

Then you can go on to the [quote flows](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_1.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.") to see how the General Liability rates products for quotes.

- **[General Liability Calculation Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_general_liability_calculation_procedure_526547.htm&release=264.0.0&type=5)**  
    The General Liability calculation procedure rates all the coverages for the quote. This calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.