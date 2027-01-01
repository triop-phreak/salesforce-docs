---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73ea39de6a52d70064ea0d03771f8f355ae8d8c1ed77d69918eba387a50d82fb
title: How to Design a Grouped Decision Matrix (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_design_grouped_decision_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_design_grouped_decision_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2159b12423928f953d07cd028feab496ff1d1852e84c2bbe3b59b5661840e1a2
description: When your business requires you to have multiple similar matrices with the same input and output headers, consider creating a grouped matrix. Learn how to create a grouped decision matrix and call it from an expression set version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How to Design a Grouped Decision Matrix (Example)

When your business requires you to have multiple similar matrices with the same input and output headers, consider creating a grouped matrix. Learn how to create a grouped decision matrix and call it from an expression set version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

1. **[Create a Grouped Matrix for Car Rental Plans](https://help.salesforce.com/s/articleView?id=ind.bre_design_grouped_decision_matrix.htm&release=264.0.0&type=5)**  
    Store the details of car rental plans for different cities using grouped matrix versions. City names are used as the values for each version’s group key.
2. **[Call the Rental Plans Matrix from an Expression Set Version](https://help.salesforce.com/s/articleView?id=ind.bre_design_grouped_decision_matrix.htm&release=264.0.0&type=5)**  
    Add a lookup table step to an expression set version to call the grouped matrix. Next, simulate the version to test if the grouped matrix works as expected.

## Create a Grouped Matrix for Car Rental Plans

Store the details of car rental plans for different cities using grouped matrix versions. City names are used as the values for each version’s group key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13809e123">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13809e123 ">To create a grouped decision matrix and configure and activate its versions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13809e123 ">Rule Engine Designer</td>

              </tr>
            </tbody>
          </table>

1. From the navigation menu in Business Rules Engine, select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Matrix** | **Next**.
4. For name, enter Car Rental Fees.
5. For type, select **Grouped**.
6. For group key, enter City.
    
    The matrix and its first version are created.
7. On the Related tab of the matrix, select **Car Rental Fees V1**.
8. Edit the version.
    1. Click **Edit**.
    2. Change the version name to Car Rental Fees NYC.
    3. In Group Key Value, enter New York City.
        
        Use this version to store the data specific to New York City.
    4. Save the version.
9. Configure the version data.
    1. To configure the column headers, click **Add Column**.
    2. Create these columns, and click **Done**.
        
        ![Column headers, header types, and data types for the first version of the grouped matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/dm_group_nyc.png)
    3. To add row data, click **Add Row** for each new row that you want to add, and configure these rows.
        
        ![Row data for the grouped version of the matrix for New York City](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/dm_group_nyc_rows.png)
        
        The values 0 and 7 in the Rental\_Days column represent the ranges: 0–6 and 7 and above respectively.
    4. Save and activate the version.
10. Create a version to store the car rental details for San Francisco.
    1. In the header of the Car Rental Fees NYC version, click **New Version**.
    2. Select **Include column headers and rows**.
    3. For name, enter Car Rental Fees SF.
    4. Enter 2 for the version rank and number.
    5. Save the version.
    6. To modify the row data, click ![Pencil icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/edit_matrix_row.png) in a cell and change the cell’s value.
        
        Here’s the modified row data for the San Francisco version.
        
        ![Row data for the grouped version of the matrix for San Francisco](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/dm_group_sf_rows.png)
    7. Save and activate the version.
11. Create a version to store the car rental details for Chicago.
    1. In the header of the Car Rental Fees SF version, click **New Version**.
    2. Select **Include column headers and rows**.
    3. For name, enter Car Rental Fees Chicago.
    4. Enter 3 for the version rank and number.
    5. To modify the row data, click ![Pencil icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/edit_matrix_row.png) in a cell and change the cell’s value.
    6. In this example, Chicago doesn’t have rental plans for SUVs. To delete rows with Car\_Type as SUV, select the row checkboxes, and click **Delete Rows**.
        
        Here’s the modified row data for the Chicago version.
        
        ![Row data for the grouped version of the matrix for Chicago](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/dm_group_chicago_rows.png)
    7. Save and activate the version.

## Call the Rental Plans Matrix from an Expression Set Version

Add a lookup table step to an expression set version to call the grouped matrix. Next, simulate the version to test if the grouped matrix works as expected.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13809e523">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13809e523 ">To create and activate an expression set:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13809e523 ">Rule Engine Designer</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13809e523 ">To run an expression set</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13809e523 ">
                  <p>Rule Engine Designer</p>
                  <p style="margin-bottom:0;">OR</p>
                  <p style="margin-bottom:0;">Rule Engine Runtime</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher (![App explorer icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/app_explorer.png)), find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Expression Sets**.
3. Click **New**.
4. Name the expression set Get Car Rental Fees.
5. Select the Default usage type and save the expression set.
6. In the Expression Set Versions area, select **Get Car Rental Fees V1**.
7. Click ![Gear icon, which opens the properties panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/properties_gear_icon.png), and enter 1 as the version rank.
8. To call the grouped decision matrix from the expression set version, add a lookup table step.
    1. Click ![Add icon in expression set builder canvas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/add_element_icon.png) in the expression set canvas, and select **Lookup Table**.
    2. In the Lookup Table Details field, start typing Car Rental, and select **Car Rental Fees**.
        
        The group key of the matrix, City, appears as one of the input variables of the selected grouped matrix.
        
        ![Grouped decision matrix selected in the lookup table step, which shows the matrix's group key as an input variable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/call_grouped_dm_from_es.png)
9. Save the version.
10. To verify that the grouped matrix works as expected, simulate the version with a few sample input values.
    
    1. Click **Simulate**.
    2. In Car\_Type, enter Hatchback, in City, enter San Francisco, and in Rental\_Days, enter 10.
    3. Simulate the version.
        
        ![Simulation results for the sample inputs passed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/simulate_grouped_dm_from_es.png)
        
        Here, San Francisco (3) is one of the values of the matrix key City. Based on this input value, the matrix version (1) whose key value is San Francisco is considered, and the output value (2) that corresponds to the values of the input variables is returned.
    
    Simulate the expression set version with a few different values for the matrix’s input variables.

To activate the expression set version, click **Back**, and then click **Activate**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note You can invoke only the expression sets that have at least one active version from calling processes such as Flow.