---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20b2fca6105336a75358ccbb3323e1683a017383dfe75c8de72c7c7e31428824
title: Set Up Decision Matrices to Determine the Risk Category for a Party Profile Onboarding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_set_up_decision_matrices_to_determine_the_risk_category_for_a_party_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_decision_matrices_to_determine_the_risk_category_for_a_party_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: addfe19258c53d492df727c04d543a740538bae7e2cd0524b60eaabf5635bfbe
description: Set up a Decision Matrix and then build an expression set to automate the calculation of a risk category for a Party Profile record.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices to Determine the Risk Category for a Party Profile Onboarding

Set up a Decision Matrix and then build an expression set to automate the calculation of a risk category for a Party Profile record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d152787e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152787e69 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152787e69 ">Rule Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d152787e69 ">To use decision tables in Business Rules Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d152787e69 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. To determine the risk category for a party profile based on employment industry, create a decision matrix.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Lookup Tables**.
    3. Click **New**.
    4. Select **Decision Matrix** and click **Next**.
    5. For Name, enter EmploymentIndustryRisk, and for Type, select **Standard**.
    6. Save your work.
    7. On the record page for your new decision matrix, on the Related tab, click version 1 of the matrix.
    8. Add columns to define your input and output data.
        
        Here’s a sample decision matrix for mapping an application form to an assessment type:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Input Data</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Output Data</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>EmploymentIndustry (Text)</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>EmploymentIndustryRisk (Number)</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Banking</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Energy and Utilities</td><td class="slds-cell-wrap" style="vertical-align:top;">2</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Government</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare</td><td class="slds-cell-wrap" style="vertical-align:top;">2</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">IT</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Mining</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Real Estate</td><td class="slds-cell-wrap" style="vertical-align:top;">2</td></tr></tbody></table>
    9. Save and activate your decision table.
2. To determine the risk category for a party profile based on employment type, create another decision matrix:
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Lookup Tables**.
    3. Click **New**.
    4. Select **Decision Matrix** and click **Next**.
    5. For Name, enter EmploymentTypeRisk, and for Type, select **Standard**.
    6. Save your work.
    7. On the record page for your new decision matrix, on the Related tab, click version 1 of the matrix.
    8. Add columns to define your input and output data.
        
        Here’s a sample decision matrix for mapping an application form to an assessment type:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Input Data</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Output Data</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>EmploymentIndustry (Text)</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>EmploymentIndustryRisk (Number)</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Full Time</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Independent Contractor</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Part-Time</td><td class="slds-cell-wrap" style="vertical-align:top;">7</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Retired</td><td class="slds-cell-wrap" style="vertical-align:top;">6</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Student</td><td class="slds-cell-wrap" style="vertical-align:top;">9</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Temporary</td><td class="slds-cell-wrap" style="vertical-align:top;">9</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unemployed</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td></tr></tbody></table>
    9. Save and activate your decision table.
3. To determine the risk category for a party profile based on source of funds, create another decision matrix.
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Lookup Tables**.
    3. Click **New**.
    4. Select **Decision Matrix** and click **Next**.
    5. For Name, enter FundSourceRisk, and for Type, select **Standard**.
    6. Save your work.
    7. On the record page for your new decision matrix, on the Related tab, click version 1 of the matrix.
    8. Add columns to define your input and output data.
        
        Here’s a sample decision matrix for mapping an application form to an assessment type:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Input Data</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Output Data</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>FundSource (Text)</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>FundSourceRisk (Number)</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business Income</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Commission</td><td class="slds-cell-wrap" style="vertical-align:top;">4</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Government Benefits</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Rental Income</td><td class="slds-cell-wrap" style="vertical-align:top;">3</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salary</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr></tbody></table>
    9. Save and activate your decision table.
4. To determine the overall risk category for a party profile based on employment industry, employment type, and source of funds, create another decision matrix.
    
    You can also associate the risk category with the date of the next party profile review in the same decision matrix.
    
    1. From the App Launcher, find and select **Business Rules Engine**.
    2. From the app navigation menu, select **Lookup Tables**.
    3. Click **New**.
    4. Select **Decision Matrix** and click **Next**.
    5. For Name, enter OverallRiskWithReviewPeriod, and for Type, select **Standard**.
    6. Save your work.
    7. On the record page for your new decision matrix, on the Related tab, click version 1 of the matrix.
    8. Add columns to define your input and output data.
        
        Here’s a sample decision matrix for mapping an application form to an assessment type:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>Input Data</strong>
                    </td>

                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
                      <strong>Output Data</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>OverallRisk (Number Range)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>OverallRiskValue (Text)</strong>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <strong>KYCReviewPeriod (Number)</strong>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">0</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Low</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">36</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">Medium</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">12</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">5</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">High</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">6</td>

                  </tr>
                </tbody>
              </table>
    9. Save and activate your decision table.

After you create the decision matrix, reference it from the Evaluate Party Profile Risk expression set template. In the sample expressions set template, update the formula in the Calculation step to suit your business needs. The flow with the label, Onboarding: Assess the Risk Category for the Party Profile and Update the Party Profile Stage, calls this expression set during the onboarding process to determine the risk category of the party profile.