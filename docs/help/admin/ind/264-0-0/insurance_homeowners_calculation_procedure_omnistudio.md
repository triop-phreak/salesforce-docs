---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec62b6cdfa385e0e9b5d9af8b0266ecf3b92cfcca5832d85e94902367ff458bb
title: Homeowners Calculation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_homeowners_calculation_procedure_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_homeowners_calculation_procedure_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6682da0e2ca41b72291838a3fcac6264ffda304d71d569453b5a2c74fb8c283d
description: This calculation procedure rates all the coverages for a quote generate using the Homeowners root product.
products:
  - Insurance
release: "264"
---
# Homeowners Calculation Procedure

This calculation procedure rates all the coverages for a quote generate using the Homeowners root product.

This calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

We expect that you'll create your own calculation procedure to rate your homeowners products. You can use **propHO3RatingProcedure\_ho3** as a model, and make changes to it so you can see how calculation procedures work.

To learn more about creating and editing calculation procedures in general, see [Calculation Procedures and Matrices](https://help.salesforce.com/s/articleview?id=xcloud.os_calculation_procedures_and_matrices.htm&type=5). To learn more about Expression Sets, the replacement for calculation procedures in later releases, see [Business Rules Engine](https://help.salesforce.com/s/articleview?id=ind.business_rules_engine.htm&type=5).

The meat of the calculation procedure is its calculation steps. Here's what each step of the **propHO3RatingProcedure\_ho3** calculation procedure does:

1. Does a matrix lookup to get the base rates by county the property is in.
2. Does a first calculation for the AOP\_AmountCoverageFactor.
3. Does a second calculation for the AOP\_AmountCoverageFactor.
4. Does a third calculation for the AOP\_AmountCoverageFactor.
5. Does a first calculation for the HUR\_AmountCoverageFactor.
6. Does a second calculation for the HUR\_AmountCoverageFactor.
7. Does a matrix lookup to get information pertaining to the year the property was built.
8. Does a matrix lookup to get information about the protection measures on the property.
9. Does a matrix lookup to get information about the local building codes.
10. Does a matrix lookup to get information about the property's fire alarm.
11. Does a matrix lookup to get information about the property's burglar alarm.
12. Calculates the premium for the Dwelling coverage.
13. Does a matrix lookup for other structures (besides the dwelling) on the property.
14. Calculates the premium for the Other Structures coverage.
15. Does a matrix lookup for personal property.
16. Calculates the premium for the Personal Property coverage.
17. Does a matrix lookup for sewer backup.
18. Calculates the premium for Sewer backup coverage.
19. Does a matrix lookup for liability.
20. Calculates the premium for the Liability coverage.
21. Does a matrix lookup for medical payments.
22. Calculates the premium for the Medical Payments coverage.
23. Does a matrix lookup for loss of use rates.
24. Calculates the premium for the Loss of Use coverage.
25. Does a matrix lookup for the building ordinance.
26. Calculates the premium for the Building Ordinance coverage.
27. Calculates the premium for the Fine Arts coverage.
28. Calculates the premium for the Bike coverage.
29. Calculates the premium for the Camera coverage.
30. Calculates the premium for the Jewelry coverage.
31. Calculates the total premium for the Scheduled Items.

## Calculation Matrices

The following calculation matrices are called by **propHO3RatingProcedure\_ho3**:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209137e281">
              <p style="margin-bottom:0;">Calculation Matrix Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209137e287">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propFLCountyBaseRates_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the location of the property within the state of
                Florida.</p>
              <p style="margin-bottom:0;">Takes a text input and returns text and numeric
                outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propYearBuiltFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles information about the year the home was
                built.</p>
              <p style="margin-bottom:0;">Takes a numeric (year) input and returns percentage
                outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propProtectionClassFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles information about how the home is built to withstand
                damage.</p>
              <p style="margin-bottom:0;">Takes numeric and text inputs and returns
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propBuildingCodeEffectivenessFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the level of building code requirements met by a
                property.</p>
              <p>Takes a numeric inputs and returns percentage
                outputs.</p>
              <p style="margin-bottom:0;">The lower the number of the input, the more
                effective the building is at withstanding natural disasters and other
                damage events. Thus, the lower the rating level for the
                building.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propFireAlarmFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles whether and what type of fire alarms the property
                has.</p>
              <p style="margin-bottom:0;">Takes a text input and returns a percentage
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propBurglarAlarmFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles whether and what type of burglar alarm a property
                has.</p>
              <p style="margin-bottom:0;">Takes a text input and returns a percentage
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propOtherStructuresRateFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the amount of coverage the customer specifies for other
                structures on the property.</p>
              <p style="margin-bottom:0;">Takes a percentage input and
                returns a percentage output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propPersonalPropertyRateFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the amount of coverage the customer specifies for
                personal property (contents).</p>
              <p style="margin-bottom:0;">Takes a percentage input and
                returns percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propSewerBackupAdditionalPremium_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles information about optional sewer backup
                coverage.</p>
              <p style="margin-bottom:0;">Takes a numeric input and returns a numeric
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propLiabilityAdditionalPremium_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles information that affects the liability coverage
                premium.</p>
              <p style="margin-bottom:0;">Takes text and numeric inputs and returns a
                numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propMedPayAdditionalPremium_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the amount the customer specifies for the medical
                payment coverage.</p>
              <p style="margin-bottom:0;">Takes a numeric input and returns a
                numeric output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propLossOfUseFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the amount of loss-of-use coverage the customer wants
                for the property.</p>
              <p style="margin-bottom:0;">Takes a percentage input and returns a
                percentage output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e281 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">propBuildingOrdinanceFactors_ho3</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209137e287 ">
              <p>Handles the building ordinance factors.</p>
              <p style="margin-bottom:0;">Take a
                numeric input and returns a numeric output.</p>
            </td>

          </tr>
        </tbody>
      </table>