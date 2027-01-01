---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6639cb6e131a0101f7f77013e10e8fa098f338e2ba8fa367173cffdedfe0e30f
title: Set Up Decision Matrices to Determine the Risk Category for a Party Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_decision_matrices_to_determine_risk_category_party_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_risk_category_party_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e51423e74d14b0b94abb353e6e735d0466f3766f5adabf58dae2beeedf05d5
description: Set up decision matrices and then build an expression set to automate the calculation of a risk category of a party profile associated with a loan applicant.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices to Determine the Risk Category for a Party Profile

Set up decision matrices and then build an expression set to automate the calculation of a risk category of a party profile associated with a loan applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169249e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169249e72 ">To create, update, and delete decision matrices and expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169249e72 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169249e72 ">To use decision tables in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169249e72 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. To determine the risk category for a party profile based on credit score, create a decision matrix.
    1. Enter Credit Score Categoryas the name of the decision matrix.
    2. Create two columns with these settings.
        
          
        | Coloumn Header | Header Type | Data Type |
        | --- | --- | --- |
        | CreditScore | Input | Number Range |
        | CreditScoreCategory | Output | Text |
    3. Add these sample rows and values.
        
        You can add more rows and values to suit your business needs.
        
         
        | CreditScore | CreditScoreCategory |
        | --- | --- |
        | 0 | Very Low |
        | 550 | Low |
        | 700 | Average |
        | 750 | High |
        | 900 | Very High |
    4. Save your changes and activate the decision matrix.
2. To determine the risk category for a party profile based on employment industry, employment type, credit score category, and annual income, create another decision matrix.
    1. EnterRisk Category as the name of the decision matrix.
    2. Create five columns with these settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | EmploymentIndustry | Input | Text |
        | EmploymentType | Input | Text |
        | CreditScoreCategory | Input | Text |
        | AnnualIncome | Input | Number Range |
        | RiskCategory | Output | Text |
    3. Add these sample rows and values.
        
            
        | EmploymentIndustry | EmploymentType | CreditScoreCategory | AnnualIncome | RiskCategoryAnnualIncome |
        | --- | --- | --- | --- | --- |
        | Banking | Salaried | Very High | 1500000 | Low |
        | Banking | Salaried | Low | 0 | Medum |
        | Banking | Salaried | Very Low | 1500000 | High |
        | Energy and Utilities | Salaried | Very High | 1500000 | Low |
        | Energy and Utilities | Salaried | Low | 0 | Medium |
        | Energy and Utilities | Self Employed Professional | Very High | 1500000 | Low |
        | IT | Salaried | Low | 1500000 | Low |
        | IT | Salaried | Very Low | 1500000 | High |
        
        You can add more rows and values to suit your business needs.
    4. Save your changes and activate the decision matrix.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure that you map the table’s output variables to the resources from the expression set version. See [Variable Mapping in Lookup Tables.](https://help.salesforce.com/s/articleView?id=ind.bre_resource_mapping_in_lookup_tables.htm&language=en_US)

After you create the decision matrices, reference them from the Risk Category Assessment expression set. The flow with the Digital Lending–India: Assess Party Profile Risk Category label calls this expression set to determine the risk category for a party profile associated with an applicant.

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)
- [Build Your Expression Set From a Template](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&type=5&language=en_US)