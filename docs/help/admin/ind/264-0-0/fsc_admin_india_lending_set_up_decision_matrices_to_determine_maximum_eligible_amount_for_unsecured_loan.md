---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 700daddec2df55c1e93dbd795cf3018c544c16395a907e13916ea35ebfc21a45
title: Set Up Decision Matrices to Determine the Maximum Eligible Amount for an Unsecured Loan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_unsecured_loan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_unsecured_loan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c696abcd1ee2dc0923578af904aa149b7741f92495d09c7f12b7bd113ae7eb
description: Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices to Determine the Maximum Eligible Amount for an Unsecured Loan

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109879e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109879e72 ">To create, update, and delete decision matrices and expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109879e72 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109879e72 ">To use decision tables in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109879e72 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. To determine the maximum eligible amount for an unsecured loan based on credit score, create a decision matrix.
    
    If you already created the decision matrix to determine the credit score category, you can skip this step.
2. To determine the maximum eligible amount for an unsecured loan based on the requested term in months, create another decision matrix.
    
    If you already created the decision matrix to determine the requested term category, you can skip this step.
3. To determine the maximum eligible amount for an unsecured loan based on the applicant's annual income, create another decision matrix.
    
    If you already created the decision matrix to determine the annual income category, you can skip this step.
4. To determine the maximum eligible amount for an unsecured loan based on the applicant’s age, create another decision matrix.
    
    If you already created the decision matrix to determine the age category, you can skip this step.
5. To determine the maximum eligible amount for an unsecured loan based on credit score category, requested term category, annual income type, risk category, age category, employment type, loan type, PIN code, product name, debt to income ratio, and income to expense ratio, create another decision matrix.
    
    1. Enter Unsecured Loan Eligibility Amount as the name of the decision matrix.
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
        | TotalIncomeToExpenseRatio | Input | Number Range |
        | MaximumEligibleAmount | Output | Number Range |
    3. Add rows and values based on your business needs.
        
        Here's a sample decision matrix.![sample decision matrix to determine maximum eligible amount for unsecured loan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/decision_matrix_for_unsecured_loan.png)
    4. Save your changes and activate the decision matrix.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note
    
    - Make sure that your users populate the debt to income, income to expense, and loan to value ratios manually to determine the maximum eligibility amount.
    - Make sure that you map the table’s output variables to the resources from the expression set version. See [Variable Mapping in Lookup Tables](https://help.salesforce.com/s/articleView?id=ind.bre_resource_mapping_in_lookup_tables.htm&type=5&language=en_US).

After you create the decision matrices, reference them from the Determine Unsecured Loan Maximum Eligible Amount expression set. The FetchAmtUnsecuredloans expression set action in the DigitalLendingIndiaGetEligiblityAmount integration procedure calls this expression set to determine the maximum eligibility amount for a secured loan. The DigitalLendingIndiaGetEligiblityAmount integration procedure is referenced in the DigitalLendingIndiaGetMaximumEligiblityAmount Omniscript.

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)
- [Build Your Expression Set From a Template](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&type=5&language=en_US)