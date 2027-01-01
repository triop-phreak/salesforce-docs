---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c768e2b83a22091e47200531db89baf303aabcaac9bffe88a02e19e78e868b04
title: Set Up Decision Matrices to Determine the Maximum Eligible Amount for a Secured Loan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_secured_loan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_secured_loan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c13be2b31a1a94a23d0fc3fe52d902fed8c355c774ba285a89f399286b96278
description: Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices to Determine the Maximum Eligible Amount for a Secured Loan

Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d353368e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d353368e72 ">To create, update, and delete decision matrices and expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d353368e72 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d353368e72 ">To use decision tables in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d353368e72 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. To determine the maximum eligible amount for a secured loan based on credit score, create a decision matrix.
    
    If you already created the decision matrix to determine the credit score category, you can skip this step.
2. To determine the maximum eligible amount for a secured loan based on the requested term in months, create another decision matrix.
    1. Enter Requested Term Category as the name of the decision matrix
    2. Create two columns with these settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | RequestedTerm | Input | Number Range |
        | RequestedTermCategory | Output | Text |
    3. Add these sample rows and values.
        
         
        | RequestedTerm | RequestedTermCategory |
        | --- | --- |
        | 0 | Short |
        | 36 | Medium |
        | 100 | Long |
        
        You can add more rows and values to suit your business needs.
    4. Save your changes and activate the decision matrix.
3. To determine the maximum eligible amount for a secured loan based on the applicant's annual income, create another decision matrix.
    1. Enter Annual Income Category as the name of the decision matrix.
    2. Create two columns with these settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | AnnualIncome | Input | Number Range |
        | AnnualIncomeCategory | Output | Text |
    3. Add these sample rows and values.
        
         
        | AnnualIncome | AnnualIncomeCategory |
        | --- | --- |
        | 0 | Low |
        | 500000 | Medium |
        | 150000 | High |
        
        You can add more rows and values to suit your business needs.
    4. Save your changes and activate the decision matrix.
4. To determine the maximum eligible amount for a secured loan based on the applicant’s age, create another decision matrix.
    1. Enter Age Category as the name of the decision matrix.
    2. Create two columns with these settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | Age | Input | Number Range |
        | AgeCategory | Output | Text |
    3. Add these sample rows and values.
        
         
        | Age | AgeCategory |
        | --- | --- |
        | 18 | Young |
        | 32 | Middle-Aged |
        | 60 | Senior Citizen |
        
        You can add more rows and values to suit your business needs.
    4. Save your changes and activate the decision matrix.
5. To determine the maximum eligible amount for a secured loan based on credit score category, requested term category, income type, risk category, age category, employment type, loan type, PIN code, product name, debt to income ratio, income to expense ratio, and loan to value ratio, create another decision matrix.
    
    1. Enter Secured Loan Eligibility Amount as the name of the decision matrix.
    2. Create these columns with these settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | CreditScoreCategory | Input | Text |
        | EmploymentType | Input | Text |
        | IncomeType | Input | Text |
        | RiskCategory | Input | Text |
        | LoanType | Input | Text |
        | ProductName | Input | Text |
        | RequestedTermCategory | Input | Text |
        | Pincode | Input | Number |
        | AgeCategory | Input | Text |
        | TotalDebtToIncomePercent | Input | Number Range |
        | TotalLoanToValuePercent | Input | Number Range |
        | TotalIncomeToExpenseRatio | Input | Number Range |
        | TotalCollateralValue | Input | Currency |
        | MaximumEligibleAmount | Output | Currency |
    3. Add rows and values based on your business needs.
        
        Here's a sample decision matrix.
        
        ![sample decision matrix to determine maximum eligible amount for secured loan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/decision_matrix_for_secured_loan.png)
    4. Save your changes and activate the decision matrix.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note
    
    - Make sure that your users populate the debt to income and income to expense ratios manually in the application form to determine the maximum eligibility amount.
    - Make sure that you map the table’s output variables to the resources from the expression set version. See [Variable Mapping in Lookup Tables](https://help.salesforce.com/s/articleView?id=ind.bre_resource_mapping_in_lookup_tables.htm&type=5&language=en_US).

After you create the decision matrices, reference them from the Determine Secured Loan Maximum Eligible Amount expression set. The FetchAmounttSecuredloans expression set action in the DigitalLendingIndiaGetEligiblityAmount integration procedure calls this expression set to determine the maximum eligibility amount for a secured loan. The DigitalLendingIndiaGetEligiblityAmount integration procedure is referenced in the DigitalLendingIndiaGetMaximumEligiblityAmount Omniscript.

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)
- [Build Your Expression Set From a Template](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&type=5&language=en_US)