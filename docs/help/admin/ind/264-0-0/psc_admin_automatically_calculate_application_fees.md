---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 535340930a0acf67ca43601beb76ed2533e1a688ed18603cde23584ae4780ab9
title: Automatically Calculate Application Fees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_automatically_calculate_application_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_automatically_calculate_application_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba24c6e2a529b18d64c006058995511f995eb17f9121f3a54ff405cabdf6aa1f
description: Use Business Rules Engine to automatically calculate processing fees associated with business license applications.
products:
  - Public Sector
release: "264"
---
# Automatically Calculate Application Fees

Use Business Rules Engine to automatically calculate processing fees associated with business license applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72929e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72929e62 ">To create decision matrices:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72929e62 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72929e62 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72929e62 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

Configure a decision matrix and expression set to determine an application fee amount based on the authorization category and type that the constituent enters in the Omniscript license application form. For example, automatically charge a base fee of $100 for a barber’s license application and $150 for a salon establishment license application.

## Create Decision Matrices for an Application

Create a decision matrix that calculates a fee for an application.

A decision matrix is a table that includes input values in one column and output values in another column. When an expression set calls a decision matrix, it finds the table row that matches the input values, and returns that row's output values. It's easy to change conditions in a decision matrix so that your agencies and departments can keep pace with ever-changing rules and policies.

Now that we've created an application form for our constituent to request a license for her in-home salon, it's time to create the decision matrices for the business rule that will determine the application fee. We create decision matrices to calculate a basic application fee and a premium (percentage-based) fee.

1. From the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/app_laucher_icon.png)), find and select **Business Rules Engine**.
2. From the app navigation menu, select **Lookup Tables**.
3. Click **New**, select **Decision Matrix**, and then click **Next**.
    
    First, let's create the matrix used to calculate the base fee.
4. For Name, enter CMBase Fee, and for Type, select **Standard**.
5. Save your work.
6. On the record page for your new decision matrix, on the Related tab, click version 1 of the matrix.
7. Add columns to define your input and output data. Use this table to create a decision matrix and name it CMBase Fee, to calculate a base fee based on values that the constituent enters in the AuthorizationCategory and AuthorizationType fields of the license application form.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
                      <strong>Input Data</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>Output Data</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>AuthorizationCategory (Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>AuthorizationType (Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>BaseFee (Currency)</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">License</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Barber's License</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">100</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">License</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Salon Establishment License</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">150</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">Permit</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Temporary Promo Event Permit</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">50</td>

                  </tr>
                </tbody>
              </table>
8. Create another decision matrix and call it CMPremiumFee, to calculate a premium, percentage-based fee based on values that the constituent enters in the AuthorizationCategory and Application Category fields of the application form.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
                      <strong>Input Data</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>Output Data</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>AuthorizationCategory (Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>Application Category (Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>PercentageFee (Percent)</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">License</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Special</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">20</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">Permit</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Special</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">30</td>

                  </tr>
                </tbody>
              </table>

## Build an Expression Set for the Business Rule

Create an expression set that calculates a fee for an application using a lookup table and variables.

Expression sets are the calculation engine of business rules. They consist of a series of steps, connected in a logical flow, built from variables, constants, and decision matrices.

Configuring an expression set is a multistep process. First, you create a usable version of your expression set. Then, you create variables and constants for inputs, outputs, and values that are used by and passed between the steps. Next, you add a logical sequence of steps that perform calculations or evaluate conditions using variables, constants, and decision matrices. After you’ve created a flow, you simulate your expression set with test values to verify that it's working as expected and then, finally, you activate the expression set.

Let's create an expression set now that calculates the application fee for our salon-owner constituent based on the values they enter in the application form and the conditions defined in our decision matrices.

1. From the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/app_laucher_icon.png)), find and select **Business Rules Engine**.
2. Click the app navigation menu and select **Expression Sets**.
3. Click **New**.
4. For Name, enter Fee\_Calculation, and then save your work.
5. On the record page for your new expression set, on the Related tab, clicks the action menu for the expression set version and select **Open in Expression Set Builder**.
6. Create the variables for the expression set.
    1. Click ![Resource Manager icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/resource_manager_icon.png), and then click **Add Resource**.
    2. Specify these options.
        
        - For Resource Type, select **Variable**.
        - For Name, enter Base\_Fee.
        - For Data Type, select **Currency**.
        - For Default Value, enter 0.
    3. Click **Done And New**.
    4. Specify these options.
        
        - For Resource Type, select **Variable**.
        - For Name, enter CMBaseFee\_BaseFee.
        - For Data Type, select **Currency**.
        - For Default Value, enter 0.
    5. Click **Done And New**.
    6. Specify these options.
        
        - For Resource Type, select **Variable**.
        - For Name, enter Premium\_Fee.
        - For Data Type, select **Currency**.
        - For Default Value, enter 0.
    7. Click **Done And New**.
    8. Specify these options.
        
        - For Resource Type, select **Variable**.
        - For Name, enter CMPremiumFee\_PercentageFee.
        - For Data Type, select **Percent**.
        - Click **Done**.
7. Add elements to the expression set to calculate the base fee.
    1. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) in the Expression Set canvas and select **Lookup Table**. In the Lookup Table Details field, search for and select **CMBaseFee**. Then, click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/element_details_icon.png) and name the element Get Base Fee.
    2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) in the Expression Set canvas and add a **Calculation** element after the Get Base Fee step. For Formula, enter CMBaseFee\_BaseFee. For Output Variable, select **Base\_Fee**. In the Element Details panel, name the calculation Set Base Fee and select **Include in Output**.
8. Add a Conditional Group to the expression set to calculate the premium fee.
    1. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) in the canvas and add a **Conditional Group** element after the Set Base Fee step.
    2. In the placeholder Condition element, click in the expression field, add **ApplicationCategory**, and complete the expression by adding \== 'Special'. Be sure to include spaces around the operator. The final expression looks like this: ApplicationCategory == 'Special'.
    3. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) after the Condition and add a **Lookup Table** to the Conditional Group. Search for and select **CMPremiumFee**.
    4. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/add_element_icon.png) after the Decision Matrix and add a **Calculation** to the Conditional Group. For Formula, enter Base\_Fee \* CMPremiumFee\_PercentageFee. For Output Variable, select **Premium\_Fee**. In the Element Details panel, name the calculation element Compute Premium Fee and select **Include in Output**.
9. Save your work.

Before activating your expression set, run simulations with default and custom test input variables. If the expression set doesn't work as expected, edit the elements and simulate again. When you're satisfied, activate it.

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)