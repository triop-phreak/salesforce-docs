---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09bdda81c1c98eef9dc733fd3418aa58d58782a23605a70cd84f7ca93d59de90
title: Workers Compensation Rating Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_workers_compensation_rating_procedure_529064.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_workers_compensation_rating_procedure_529064.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2b411157e1c9dd36e2fb872a7ae1cd901d25f71774905ecd983fa5f3fe7848c
description: A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.
products:
  - Insurance
release: "264"
---
# Workers Compensation Rating Procedure

A rating is a risk-based calculation of a premium based on a set of input characteristics. We use rating procedures to price insurance products and health plans. You'll set up, map, and implement rating procedures for all your products and plans.

Each insurer defines how they will calculate prices for their insurance products. This rating procedure provides one realistic example for calculating workers compensation insurance product prices. You can use our example as a guide while you decide how to create your own rating procedure.

To learn the basics about Vlocity Insurance rating procedures for pricing insurance products, see Rating Procedures.

## Integration Procedure for Workers Compensation

To rate the Workers Compensation insurance product, we use this Integration procedure:

- Type/Subtype - insRating/WorkersCompensationNCCi
- Integration Procedure Name - WorkersCompensationNCCIRating

Here are details of what each component in the Integration Procedure does:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158138e74">
              <p style="margin-bottom:0;">Component Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158138e80">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158138e86">
              <p style="margin-bottom:0;">What It Does</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d158138e92">
              <p style="margin-bottom:0;">What It Calls</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">RatePayrollLinesAction</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Calculation Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">It uses the service <strong class="uicontrol">PricingMatrixCalculationService</strong> to calculate the payroll.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">WorkersCompensationNCCI</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">addLocationInstanceKeyForSingle</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">For a single input, this component sets the premium.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">MultipleInputsNoMerge</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">For a multiple inputs, this component sets the different premiums.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">SingleInputDoMerge</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Merges the results for a single input.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">RollUpCoverageAmounts</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Sets the sum of all coverage amounts.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">MergeInputsForCoverageB</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">List Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Arranges Coverage B values in order.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">MergeInputs</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Arranges all inputs in an order.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">RateCoverageBAndFinal</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Calculation Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">It uses the service <strong class="uicontrol">PricingMatrixCalculationService</strong> to calculate liability and schedule.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">WorkersCompensationLiabilityAndSchedule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">MergeRatingResults</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Merges coverage premiums for different locations. </p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">Ins_transRatingWorkerComp_IP</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">MergeInProductKeys</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">List Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Merges the product keys for different locations.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">transformOptionalPremium</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Transforms the data for the optional premiums.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">Ins_TransWcOptionalPremiums_RatingIP</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e74 ">
              <p style="margin-bottom:0;">SetOutput</p>
            </td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e80 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e86 ">
              <p style="margin-bottom:0;">Arranges the output premium values in an order.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d158138e92 ">
              <p style="margin-bottom:0;">None</p>
            </td>

          </tr>
        </tbody>
      </table>

The Workers Compensation rating procedure also uses calculation procedures to perform a series of calculations on matrix lookups and user-defined variables and constants. A calculation matrix is a table that looks up information using multiple input dimensions and returns the corresponding output value. The Workers Compensation Integration Procedure calls these calculation procedures:

- [WorkersCompensationNCCI](https://help.salesforce.com/s/articleView?id=ind.insurance_workerscompensationncci_calculation_procedure_529212.htm&release=264.0.0&type=5 "The WorkersCompensationNCCI calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.")
    
    Calculates the premiums for payroll.
- [WorkersCompensationLiabilityAndSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_workerscompensationliabilityandschedule_calculation_procedure_529247.htm&release=264.0.0&type=5 "The WorkersCompensationLiabilityAndSchedule calculation procedure does this")
    
    Calculates the premium for liability and schedule.

- **[WorkersCompensationNCCI Calculation Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_workerscompensationncci_calculation_procedure_529212.htm&release=264.0.0&type=5)**  
    The WorkersCompensationNCCI calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.
- **[WorkersCompensationLiabilityAndSchedule Calculation Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_workerscompensationliabilityandschedule_calculation_procedure_529247.htm&release=264.0.0&type=5)**  
    The WorkersCompensationLiabilityAndSchedule calculation procedure does this