---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06e5e520cd909f7c3e5635e9acaac86d0ed8c080dad02535b1eeee87f80283c6
title: Renters Calculation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_renters_calculation_procedure_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_renters_calculation_procedure_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e94864838e4e2a6b0565e1091441e7880e47eed86b1142a1e195af6001aa7be3
description: This calculation procedure rates all the coverages for a quote generate using the Renters root product.
products:
  - Insurance
release: "264"
---
# Renters Calculation Procedure

This calculation procedure rates all the coverages for a quote generate using the Renters root product.

This calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

We expect that you'll create your own calculation procedure to rate coverages for your renters insurance products. You can use **propHO4RatingProcedure\_ho4** as a model, and make changes to it so you can see how calculation procedures work.

The meat of the calculation procedure is its calculation steps. Here's what each step of the **propHO4RatingProcedure\_ho4** calculation procedure does:

1. Does a matrix lookup to get the base rates by county the property is in.
2. Does a matrix lookup to get information about the protection measures on the property.
3. Does a matrix lookup to get information about the property's burglar alarm.
4. Does a matrix lookup to get information about the property's fire alarm.
5. Calculates the premium for the contents (Personal Property) coverage.
6. Does a matrix lookup for liability.
7. Calculates the premium for the Liability coverage.
8. Does a matrix lookup for medical payments.
9. Calculates the premium for the Medical Payments coverage.
10. Calculates the premium for the Fine Arts coverage.
11. Calculates the premium for the Bike coverage.
12. Calculates the premium for the Camera coverage.
13. Calculates the premium for the Musical Equipment coverage.
14. Calculates the premium for the Jewelry coverage.
15. Calculates the total premium for the Scheduled Items.
16. Does a matrix lookup for loss of use.

## Calculation Matrices

The following calculation matrices are called by **propHO4RatingProcedure\_ho4**:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177518e170">
              <p style="margin-bottom:0;">Calculation Matrix Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177518e176">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propFLCountyBaseRates_ho4</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles the location of the property within the state of
                Florida.</p>
              <p style="margin-bottom:0;">Takes a text input and returns text and numeric
                outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propProtectionClassFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles information about how the home is built to withstand
                damage.</p>
              <p style="margin-bottom:0;">Takes numeric and text inputs and returns
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propBurglarAlarmFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles whether and what type of burglar alarm a property
                has.</p>
              <p style="margin-bottom:0;">Takes a text input and returns a percentage
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propFireAlarmFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles whether and what type of fire alarms the property
                has.</p>
              <p style="margin-bottom:0;">Takes a text input and returns a percentage
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propLiabilityAdditionalPremium_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles information that affects the liability coverage
                premium.</p>
              <p style="margin-bottom:0;">Takes text and numeric inputs and returns a
                numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propMedPayAdditionalPremium_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles the amount the customer specifies for the medical
                payment coverage.</p>
              <p style="margin-bottom:0;">Takes a numeric input and returns a
                numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e170 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propLossOfUseFactors_ho4</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d177518e176 ">
              <p>Handles the amount of loss-of-use coverage the customer wants
                for the property.</p>
              <p style="margin-bottom:0;">Takes a numeric input and returns a
                numeric output.</p>
            </td>

          </tr>
        </tbody>
      </table>