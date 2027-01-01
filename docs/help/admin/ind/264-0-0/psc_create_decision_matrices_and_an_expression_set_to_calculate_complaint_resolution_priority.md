---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b55445e1c661e1f757b3470d79417009b8548df23320625545770343e7dbcf79
title: Create Decision Matrices and an Expression Set to Calculate Complaint Resolution Priority
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_decision_matrices_and_an_expression_set_to_calculate_complaint_resolution_priority.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_decision_matrices_and_an_expression_set_to_calculate_complaint_resolution_priority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9eae54547f20fba0cf9eaea2f66c1c7d9e1b445205ca9ef901868f388a635ad
description: Create a decision matrix to map priority and completeness levels determined by the Calculate Complaint Resolution Score flow to numerical values for calculating the resolution priority of a complaint. Next, create another decision matrix to specify the weights that the expression set assigns to the priority and completeness values when determining the resolution priority of a complaint. Then, create an expression set from the Calculate Public Complaint Score expression set template.
products:
  - Public Sector
release: "264"
---
# Create Decision Matrices and an Expression Set to Calculate Complaint Resolution Priority

Create a decision matrix to map priority and completeness levels determined by the Calculate Complaint Resolution Score flow to numerical values for calculating the resolution priority of a complaint. Next, create another decision matrix to specify the weights that the expression set assigns to the priority and completeness values when determining the resolution priority of a complaint. Then, create an expression set from the Calculate Public Complaint Score expression set template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37890e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e60 ">
              <p style="margin-bottom:0;">To create decision matrices and expression sets:</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e60 ">
              <p style="margin-bottom:0;">Rule Engine Designer permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

## Define Numerical Values for Priority and Completeness Levels

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**, and then select **Decision Matrix**.
3. Click **Next**.
4. For Name, enter ParameterValues.
5. For Type, select **Standard**.
6. Save the matrix.
7. On the Related tab of the decision matrix record page, select version 1 of the matrix with the name ParameterValues\_V1.
8. To define your input and output data, add columns to the matrix.
    1. Click **Add Column**. For Column Header, enter Parameter, for Header Type select **Input**, and for Data Type select **Text**.
    2. Click **Add Column**. For Column Header, enter SubParameter, for Header Type select **Input**, and for Data Type select **Text**.
    3. Click **Add Column**. For Column Header, enter Value, for Header Type select **Output**, and for Data Type select **Number**.
    4. Click **Done**.
9. Add rows to map the high, medium, and low priority and completeness levels to numerical values. Here’s a sample set of input and output data.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d37890e244">Input Data</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37890e247">Output Data</th>
                </tr>
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37890e253"> Parameter (Text)</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37890e256">Subparameter (Text)</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37890e259"> Value (Number)</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Parameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e253 ">Completeness </td>

                  <td data-label="Subparameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e256 ">Low </td>

                  <td data-label="Value (Number)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e247 d37890e259 ">5</td>

                </tr>
                <tr class="">
                  <td data-label="Parameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e253 ">Completeness</td>

                  <td data-label="Subparameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e256 ">Medium</td>

                  <td data-label="Value (Number)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e247 d37890e259 ">8</td>

                </tr>
                <tr class="">
                  <td data-label="Parameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e253 ">Completeness</td>

                  <td data-label="Subparameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e256 ">High</td>

                  <td data-label="Value (Number)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e247 d37890e259 ">10</td>

                </tr>
                <tr class="">
                  <td data-label="Parameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e253 ">Priority</td>

                  <td data-label="Subparameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e256 ">Low</td>

                  <td data-label="Value (Number)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e247 d37890e259 ">5</td>

                </tr>
                <tr class="">
                  <td data-label="Parameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e253 ">Priority</td>

                  <td data-label="Subparameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e256 ">Medium</td>

                  <td data-label="Value (Number)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e247 d37890e259 ">8</td>

                </tr>
                <tr class="">
                  <td data-label="Parameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e253 ">Priority</td>

                  <td data-label="Subparameter (Text)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e244 d37890e256 ">High</td>

                  <td data-label="Value (Number)" class="slds-cell-wrap" style="vertical-align:top;" headers="d37890e247 d37890e259 ">10</td>

                </tr>
              </tbody>
            </table>
10. Save and activate the decision matrix.

## Define Weights for Priority and Completeness

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**, and then select **Decision Matrix**.
3. Click **Next**.
4. For Name, enter ParameterWeights.
5. For Type, select **Standard**.
6. Save the matrix.
7. On the Related tab of the decision matrix record page, select version 1 of the matrix with the name ParameterWeights\_V1.
8. To define your input and output data, add columns to the matrix.
    1. Click **Add Column**. For Column Header, enter Parameter, for Header Type select **Input**, and for Data Type select **Text**.
    2. Click **Add Column**. For Column Header, enter Weight, for Header Type select **Output**, and for Data Type select **Number**.
    3. Click **Done**.
9. Add rows to assign weights to the priority and completeness parameters. Here’s a sample set of input and output data.
    
     
    | Input Data | Output Data |
    | --- | --- |
    | Parameter (Text) | Weight (Number) |
    | Completeness | 0.5 |
    | Priority | 0.5 |
10. Save and activate the decision matrix.

## Build an Expression Set to Calculate Complaint Resolution Priority

1. From the App Launcher, find and select **Expression Set Templates**.
2. Select **Calculate Public Complaint Score**.
3. Click **Save As**, and then select **New Expression Set**.
4. In the New Expression Set window, click **Save**.
5. In Expression Set Properties, set a start date time, an end date time, and a rank.
    
    When more than one enabled version matches an expression set call and the date-time periods overlap, the version with the highest rank is chosen. For example, if two enabled versions have the rank values 1 and 2, the version with rank 2 is chosen.
6. Save and activate the expression set.