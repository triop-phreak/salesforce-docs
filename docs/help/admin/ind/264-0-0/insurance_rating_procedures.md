---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7221b394c378bb9000c0dd70d223a7d5f847ae76e74ebfb3c5919d4faf2c541c
title: Learn About Rating Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rating_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rating_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1569ad1dfa0382f4a1c018c2fd8fd87d05a304a5e49691c58d8d695e629e8e59
description: Rating procedures are the backbone of insurance pricing. Learn how services, product models, and rating procedures work together to price insurance products.
products:
  - Insurance
release: "264"
---
# Learn About Rating Procedures

Rating procedures are the backbone of insurance pricing. Learn how services, product models, and rating procedures work together to price insurance products.

## What’s a Rating?

A rating is a risk-based calculation of a premium based on a set of input characteristics. For example, in an auto insurance policy, rating input characteristics include the type of vehicle, number of miles driven annually, and safety features on the car.

Ratings determine the cost a customer pays in exchange for the risk taken on by the insurance carrier.

Here's an example of a typical insurance rating formulation:

- Base premium = (Amount of Coverage / $1000) \* Base Rate
- Adjusted rate = Base Premium \* Rate Risk Factor
    
    Rate Risk Factor is a percentage adjustment to the base premium based on risk.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208329e68">
                  <p style="margin-bottom:0;">Risk Level</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208329e74">
                  <p style="margin-bottom:0;">Rate Risk Factor</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208329e80">
                  <p style="margin-bottom:0;">Rate Adjustment</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Risk Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e68 ">
                  <p style="margin-bottom:0;">Low</p>
                </td>

                <td data-label="Rate Risk Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e74 ">
                  <p style="margin-bottom:0;">Less than 1</p>
                </td>

                <td data-label="Rate Adjustment" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e80 ">
                  <p style="margin-bottom:0;">Decrease in premium. With a factor of 0.9, the price is 90% of base premium.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Risk Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e68 ">
                  <p style="margin-bottom:0;">Average</p>
                </td>

                <td data-label="Rate Risk Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e74 ">
                  <p style="margin-bottom:0;">1</p>
                </td>

                <td data-label="Rate Adjustment" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e80 ">
                  <p style="margin-bottom:0;">No adjustment. With a factor of 1, the price is 100% of base premium.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Risk Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e68 ">
                  <p style="margin-bottom:0;">High</p>
                </td>

                <td data-label="Rate Risk Factor" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e74 ">
                  <p style="margin-bottom:0;">Greater than 1</p>
                </td>

                <td data-label="Rate Adjustment" class="slds-cell-wrap" style="vertical-align:top;" headers="d208329e80 ">
                  <p style="margin-bottom:0;">Increase in premium. With a factor of 1.1, the price is 110% of base premium.</p>
                </td>

              </tr>
            </tbody>
          </table>
- Each coverage has its own coverage amount and formula.
- Total Premium = Base Premium + All Coverage Premiums.

## Rating Procedures for Insurance Products

Rating procedures contain all the ratings information and calculations required for your users to rate insurance products according to customer needs.

An insurance product can use a single rating procedure, or have multiple rating procedures configured within its hierarchy. Many insurance products can use the same rating procedure. Rating procedures are mapped to your product specifications. Attributes are mapped for the inputs and outputs of the rating procedure.

When you quote, renew, and endorse an insurance product, the pricing services use the product model data, product rating procedure, and pricing formulas to price the coverages. The services:

1. Pull data from the product model to form the rating input data.
2. Call the rating procedure and rating input data to calculate the coverage prices.
3. Take the coverage price data returned by the rating procedure, then inserts it into the product model.
4. Roll up the coverage prices to the total (quoted) premium price.

Some services that rate products are `InsProductService:getRatedProducts`, `InsProductService:rePriceProduct`, `InsQuoteService:priceRootItem`, and `InsQuoteService:updateQuoteLine`.

## How Rating Procedures and Product Specs Fit Together

Create rating procedures with all input and outputs before you create root product specs and child product specs. Then, when it's time to map rating procedures to products, everything is ready to go. You can reuse input mappings on coverage specs (which are children of root product specs) if you're using the same coverage specs in multiple root products.

Learn more in [Mapping Ratings to Product Specs](https://help.salesforce.com/s/articleView?id=ind.insurance_mapping_ratings_to_product_spec_610341.htm&release=264.0.0&type=5 "After you configure rating procedures, map ratings to your product specs. Complete this task for all your product specs, including insured item specs, insured party specs, and root product specs. OmniScripts and other components use services that read the mappings and formulas, and then return premium prices to your users.").