---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 325e48729d23ef651b895cbca1db5f0393a9fc42841db63bbbe6c4c639bc3e5a
title: Automatically Create a Fee for an Inspection or Enforcement Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_rtf_sf_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_rtf_sf_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 365be1402603a7e383b8cbc567f3aa07b4f7c36c5152eed3d7cfa668c6f4376e
description: Build automation that creates a regulatory transaction fee from an inspection visit or a violation enforcement action in Public Sector.
products:
  - Public Sector
release: "264"
---
# Automatically Create a Fee for an Inspection or Enforcement Action

Build automation that creates a regulatory transaction fee from an inspection visit or a violation enforcement action in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49519e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49519e64 ">To create decision matrices:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49519e64 ">Rule Engine Designer</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49519e64 ">To create, update, and delete expression sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49519e64 ">Rule Engine Designer</td>

            </tr>
          </tbody>
        </table>

## Create a Decision Matrix to Calculate a Fee for an Inspection or Enforcement Action

Create a decision matrix that calculates a regulatory transaction fee from an inspection visit or a violation enforcement action.

Use Business Rules Engine to automatically calculate fees associated with inspections or enforcement actions. First, set up a decision matrix that contains input values in one column and output values in another column. When an expression set calls the decision matrix, it finds the table row that matches the input values, and returns that row’s output values. For example, set a base fee for each zip code that you serve in a lookup table.

1. From the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/app_laucher_icon.png)) find and select **Business Rules Engine**.
2. Click the app navigation menu and select **Lookup Tables**.
3. Click **New**, and then select **Decision Matrix**.
4. Click **Next**.
5. Specify these details.
    1. For Name, enter Base\_Application\_Fee.
    2. For Type, select **Standard**.
6. Save your work.
7. On the record page of the decision matrix, on the Related tab, select version 1 of the matrix.
8. To define your input and output data, add columns to the matrix.
    1. Click **Add Column**. For Column Header, enter ZipCode, for Header Type select **Input**, and for Data Type select **Number**.
    2. Click **Add Column**. For Column Header, enter BaseFee, for Header Type select **Output**, and for Data Type select **Currency**.
    3. Click **Done**.
9. Add these input and output data values in separate rows of the matrix.
    
     
    | Input Data | Output Data |
    | --- | --- |
    | Zip Code (Number) | BaseFee (Currency) |
    | --- | --- |
    | 73933 | $116 |
    | 49448 | $153 |
    | 18195 | $85 |
    | 85215 | $118 |
    | 72366 | $163 |
    | 07305 | $142 |
    | 11581 | $82 |
    | 43027 | $112 |
10. Activate the decision matrix.

## Build an Expression Set to Calculate a Fee for an Inspection or Enforcement Action

Create an expression set that calculates regulatory transaction fees using a lookup table and variables.

In the expression set, configure a step to call the input and output values in a decision matrix. Create variables to assign values for additional fees and other parameters. Then, configure calculations that use the lookup table and variables to calculate an additional fee and a total fee.

For example, create an expression set to calculate a base fee using the zip code of the establishment, an additional fee based on the number of seats in the establishment, and a total fee that combines the two fees.

### Create an Expression Set

Create the expression set to perform fee calculations based on the lookup table inputs and outputs and other parameters.

1. From the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/app_laucher_icon.png)) find and select **Business Rules Engine**.
2. Click the app navigation menu and select **Expression Sets**.
3. Click **New**.
4. For Name, enter Application\_Fee.
5. For Usage Type, select **Default**.
6. Save your work.

### Create Expression Set Resources

Create variables and constants to store values for calculations.

1. On the record page for your new expression set, select version 1 of the expression set.
2. Click ![Resource Manager icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/resource_manager_icon.png), and then click **Add Resource**.
3. Specify these options.
    1. For Resource Type, select **Variable**.
    2. For Resource Name, enter Base\_Fee.
    3. For Data Type, select **Currency**.
    4. For Decimal, enter 0.
4. Click **Done And New**.
5. Specify these options.
    1. For Resource Type, select **Variable**.
    2. For Resource Name, enter Additional\_Fee.
    3. For Data Type, select **Currency**.
    4. For Decimal, enter 0.
6. Click **Done and New**.
7. Specify these options.
    1. For Resource Type, select **Variable**.
    2. For Resource Name, enter Total\_Fee.
    3. For Data Type, select **Currency**.
    4. For Decimal, enter 0.
8. Click **Done and New**.
9. Specify these options.
    1. For Resource Type, select **Variable**.
    2. For Resource Name enter Seating\_Capacity.
    3. For Data Type, select **Number**.
    4. For Decimal, enter 0.
10. Click Done and New.
11. Specify these options.
    1. For Resource Type, select **Constant**.
    2. For Resource Name enter Seating\_Capacity\_Base\_Fee.
    3. For Data Type, select **Currency**.
    4. For Decimal, enter 0.
    5. For Default Value, enter $25.
12. Click **Done**.

### Configure a Lookup Table Element

Add a Lookup Table element to call inputs and outputs from a decision matrix.

1. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) in the Expression Set canvas and select **Lookup Table**. In the Lookup Table Details field, search for and select **Base\_Application\_Fee**. Then, click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/element_details_icon.png) and name the element Get Base Fee.
2. In the Set Base Fee element, select **Map Variables**.
3. Expand **Output Variables**.
4. For Action, select **Map**, and then search for and select **Base\_Fee**.
5. Click **Done**.
6. In the Element Details panel, name the lookup table element Set Base Fee and select **Include in Output**.

### Configure Calculation Elements

Add Calculation elements to calculate the additional fee based on seating capacity and the total fee.

1. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) after the Decision Matrix and add a Calculation element.
2. For Formula, enter Seating\_Capacity \* Seating\_Capacity\_Base\_Fee.
3. For Output Variable, enter Additional\_Fee.
4. In the Element Details panel, name the calculation element Compute Additional Fee and select **Include in Output**.
5. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) in the canvas and add a Calculation element after the Compute Additional Fee step.
6. For Formula, enter Base\_Fee + Additional\_Fee.
7. For Output Variable, enter Total\_Fee.
8. In the Element Details panel, name the calculation element Compute Total Fee and select **Include in Output**.
9. Save your work.
    
    Before activating your expression set, run simulations with default and custom test input variables. For example, enter a number for seating capacity and enter a zip code that’s listed in the decision matrix, and click **Simulate**. If the expression set doesn't work as expected, edit the elements and simulate again. When you're satisfied, activate it.

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)