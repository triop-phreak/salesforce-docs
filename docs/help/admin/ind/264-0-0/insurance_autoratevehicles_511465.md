---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48def2952439dc8c6d6032e61e7c41c66d5d84feac10c6c91ed1aa29b0e77fed
title: autoRateVehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_autoratevehicles_511465.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_autoratevehicles_511465.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42af55fde68c9caf52cca891226d5b41fd3d39d0e95ed090729b6ae0fcbb519f
description: This calculation procedure rates all vehicles to be insured.
products:
  - Insurance
release: "264"
---
# autoRateVehicles

This calculation procedure rates all vehicles to be insured.

![Illustrates the autoRateVehicles calculation procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/express_ratevehicles_diagram.png)

It includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

We expect that you'll create your own calculation procedure to rate vehicles for your auto insurance products. You can use autoRateVehicles as a model, and make changes to it so you can see how calculation procedures work.

The meat of the calculation procedure is its calculation steps. Here's what each step of the autoRateVehicles calculation procedure does:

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

The calculation matrices called by autoRateVehicles are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315768e200">
            <p style="margin-bottom:0;">Calculation Matrix Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315768e206">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarAltFuel</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles customer input that says whether a car uses alternative
              fuels or not.</p>
            <p>Takes a true or false input, and returns
              percentage outputs.</p>
            <p style="margin-bottom:0;">Cars with alternative fuels rate out at
              lower prices than cars without.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarBrakes</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles customer input that says whether a car has anti-lock
              brakes or not.</p>
            <p>Takes a true or false input, and returns
              percentage outputs.</p>
            <p style="margin-bottom:0;">Cars with anti-lock brakes rate out at
              lower prices than cars without anti-lock brakes.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarStability</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles customer input that says whether a car has anti-lock
              brakes or not.</p>
            <p>Takes a true or false input, and returns a
              percentage output.</p>
            <p style="margin-bottom:0;">Cars with stability control rate out
              slightly lower than cars without it.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarSymbol</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p style="margin-bottom:0;">Takes a numeric
              input. Returns percentage outputs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarTheft</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles customer input that says whether a car has an antitheft
              device or not.</p>
            <p style="margin-bottom:0;">Takes a true or false input. Returns a
              percentage output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarValue</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p style="margin-bottom:0;">Takes a numeric input. Returns numeric and
              percentage outputs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoCarYear</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles customer input of the car's year.</p>
            <p style="margin-bottom:0;">Takes a
              numeric input. Returns percentage outputs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoDeductCCD</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles the deductible a customer chooses.</p>
            <p>Takes a
              numeric input. Returns a percentage output.</p>
            <p style="margin-bottom:0;">The higher the
              deductible chosen, the lower the rating.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoLimitBIPD</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles limits for bodily injury and property damage a customer
              chooses.</p>
            <p style="margin-bottom:0;">Takes numeric inputs. Returns a percentage
              output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoLimitMED</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles the limit a customer chooses for medical
              expenses.</p>
            <p>Takes a numeric value. Returns a percentage
              output.</p>
            <p style="margin-bottom:0;">The higher the limit chosen, the higher the
              rating.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">autoLimitUM</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles the limit for uninsured motorists a customer
              chooses.</p>
            <p style="margin-bottom:0;">Takes a split numeric value. Returns a percentage
              output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e200 ">
            <p style="margin-bottom:0;">deductCOLL</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315768e206 ">
            <p>Handles the deductible a customer chooses for collision
              coverage.</p>
            <p style="margin-bottom:0;">Takes a numeric value. Returns a percentage
              output.</p>
          </td>

        </tr>
      </tbody>
    </table>

You can (and probably will) make changes to these calculation matrices to reflect the ratings for your auto insurance products.

To learn how to work with calculation matrices, see [https://help.salesforce.com/s/articleview?id=xcloud.os\_calculation\_matrices.htm&type=5](https://help.salesforce.com/s/articleview?id=xcloud.os_calculation_matrices.htm&type=5).

To learn the basics about Vlocity Insurance rating procedures for pricing insurance products, see [Learn About Rating Procedures](https://help.salesforce.com/s/articleView?id=ind.insurance_rating_procedures.htm&release=264.0.0&type=5 "Rating procedures are the backbone of insurance pricing. Learn how services, product models, and rating procedures work together to price insurance products.").