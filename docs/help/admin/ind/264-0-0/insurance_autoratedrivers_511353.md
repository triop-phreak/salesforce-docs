---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d07b27b4b9d938836b7f546ec29a27f95ae5ab4134cd746d7110eba154102f4
title: autoRateDrivers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_autoratedrivers_511353.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_autoratedrivers_511353.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abb29e1eb2c52071dd021097d4193e450a1fbb9e39c02eaf5b205f84f2304594
description: This calculation procedure rates all drivers to be insured on a per-vehicle basis. That is, it rates each driver attached to each vehicle.
products:
  - Insurance
release: "264"
---
# autoRateDrivers

This calculation procedure rates all drivers to be insured on a per-vehicle basis. That is, it rates each driver attached to each vehicle.

![Illustrates the workflow for the autoRateDrivers calculation procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_ratedrivers_overviewdiagram.png)

Here's what the autoRateDrivers calculation looks like in detail:

![Illustrates the high-level workflow for autoRateDrivers calculation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/express_ratedriversdetail_diagram.png)

Some drivers will be rated more than once by this calculation procedure.

This calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

We expect that you'll create your own calculation procedure to rate drivers for your auto insurance products. You can use autoRateDrivers as a model, and make changes to it so you can see how calculation procedures work.

The meat of the calculation procedure is its calculation steps. Here's what each step of the autoRateDrivers calculation procedure does:

1. Calculates the driver's age.
2. Calculates the driver's years of driving experience.
3. Calculates the number of points the driver has on their license.
4. Does a Matrix Lookup to determine whether the driver is a good student.
5. Does a Matrix Lookup to determine whether the driver is a safe driver.
6. Does a Matrix Lookup to get values for the driver class (demographic info).
7. Does a Matrix Lookup to get values based on the driver's points.
8. Does a Matrix Lookup to get values based on whether the driver is a safe driver.
9. Calculates a value for the driver's bodily injury & property damage coverage.
10. Calculates a value for the driver's uninsured motorist coverage.
11. Calculates a value for the driver's medical payment coverage.
12. Calculates a value for the driver's comprehensive coverage.
13. Calculates a value for the driver's collision coverage.

## Aggregation Steps

autoRateDrivers includes aggregation steps that calculate aggregated premiums per driver for specific coverages:

1. Calculates the rated driver Bodily Injury & Property Damage (BIPD) by averaging the driverBIPD outputs from each run of the calculation steps.
    
    If one driver has been rated twice because they're in two driver+vehicle sets, this step averages their BIPD rating and returns one value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    This works the same way and for the same reason for all the following aggregation steps.
2. Calculates the rated driver Uninsured Motorist (UM) by averaging driverUM outputs from each run of the calculation steps.
3. Calculates the rated driver Medical payments (MED) by averaging driverMED outputs from each run of the calculation steps.
4. Calculates the rated driver comprehensive (CCD) by averaging driverCCD outputs from each run of the calculation steps.
5. Calculates the rated driver Collision (COLL) by averaging driverCOLL outputs from each run of the calculation steps.

## Calculation Matrices

The following calculation matrices are called by autoRateDrivers:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194707e231">
              <p style="margin-bottom:0;">Calculation Matrix Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194707e237">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e231 ">
              <p style="margin-bottom:0;">autoDriverClass</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e237 ">
              <p>Handles a combination of characteristics of drivers as
                entered by customers:</p>
              <ul>
                <li>
                  <p>Years experience</p>
                </li>

                <li>
                  <p>Gender</p>
                </li>

                <li>
                  <p>Marital Status</p>
                </li>

                <li>
                  <p>Good Student</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">Takes inputs that vary per characteristic.
                These inputs are outputs of other calculation matrices. Returns
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e231 ">
              <p style="margin-bottom:0;">autoDriverGoodStudent</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e237 ">
              <p>Handles the GPA of a student driver entered by a
                customer.</p>
              <p style="margin-bottom:0;">Takes a numeric value. Returns a Y or N
                value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e231 ">
              <p style="margin-bottom:0;">autoDriverPoints</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e237 ">
              <p>Handles the points on the driver's record, entered by a
                customer.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a number of
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e231 ">
              <p style="margin-bottom:0;">autoDriverSafe</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e237 ">
              <p>Handles user data about whether a driver is rated as
                safe.</p>
              <p style="margin-bottom:0;">Takes a Y or N input. Returns a number of
                percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Matrix Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e231 ">
              <p style="margin-bottom:0;">autoSafeDriver</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194707e237 ">
              <p>Handles data about a driver's safety
                record.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns a Y or N
                output.</p>
            </td>

          </tr>
        </tbody>
      </table>