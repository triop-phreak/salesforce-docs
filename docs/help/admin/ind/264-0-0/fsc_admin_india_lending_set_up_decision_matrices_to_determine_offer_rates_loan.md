---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cf6d29954d4efe161d045771a3b3dc2a928cacc0d0853c081081098ded5dd73
title: Set Up Decision Matrices to Determine Offer Rates for a Loan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_decision_matrices_to_determine_offer_rates_loan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_offer_rates_loan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c37c37cbe0eeb586042b2f61b69f0bdef39586ea43f046a93c02d46217c1dc
description: Set up decision matrices and then build an expression set to automate the process of identifying and presenting loan offers that are best suited for a loan applicant.
products:
  - Financial Services
release: "264"
---
# Set Up Decision Matrices to Determine Offer Rates for a Loan

Set up decision matrices and then build an expression set to automate the process of identifying and presenting loan offers that are best suited for a loan applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d361632e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d361632e72 ">To create, update, and delete decision matrices and expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d361632e72 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d361632e72 ">To use decision tables in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d361632e72 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. To determine the offer rates for a loan based on credit score, create a decision matrix.
    
    If you already created the decision matrix to determine the credit score category, you can skip this step.
2. To determine the offer rates for a loan based on the requested term, create another decision matrix.
    
    If you already created the decision matrix to determine the requested term category, you can skip this step.
3. To determine the offer rates for a loan based on the applicant’s annual income, create another decision matrix.
    
    If you already created the decision matrix to determine the annual income category, you can skip this step.
4. To determine the offer rates for a loan based on the applicant’s age, create another decision matrix.
    
    If you already created the decision matrix to determine the age category, you can skip this step.
5. To determine the offer rates for a loan based on the requested amount, create another decision matrix.
    1. Enter Requested Amount Category as the name of the decision matrix.
    2. Create two columns with these settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | RequestedAmount | Input | Number Range |
        | RequestedAmountCategory | Output | Text |
    3. Add these sample rows and values.
        
         
        | RequestedTerm | RequestedTermCategory |
        | --- | --- |
        | 100000 | Very Low |
        | 500000 | Low |
        | 1000000 | Medium |
        | 2000000 | High |
        | 5000000 | Very High |
        
        You can add more rows and values to suit your business needs.
        
        Here's a sample decision matrix.
        
        ![sample decision matrix to detemine offer rates for a loan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/decision_matrix_for_offer_rates.png)
    4. Save your changes and activate the decision matrix.
6. To determine the offer rates for a loan based on credit score category, employment type, annual income category, risk category, loan type, requested term category, PIN code, age group, requested amount category, create another decision matrix.
    
    1. Enter Loan Offer Rate as the name of the decision matrix.
    2. Add these columns and settings.
        
          
        | Column Header | Header Type | Data Type |
        | --- | --- | --- |
        | CreditScoreCategory | Input | Text |
        | EmploymentType | Input | Text |
        | AnnualIncomeCategory | Input | Text |
        | RiskCategory | Input | Text |
        | LoanType | Input | Text |
        | RequestedTermCategory | Input | Text |
        | Pincode | Input | Number |
        | AgeCategory | Input | Text |
        | RequestedAmountCategory | Input | Text |
        | InterestRate | Output | Percent |
        | InterestRateType | Output | Text |
        | ValidStartDate | Output | Text |
        | ValidEndDate | Output | Text |
    3. Add rows and values based on your business needs.
        
        Here's a sample decision matrix.![sample decision matrix to determine offer rates for a loan 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending_india/decision_matrix_for_offer_rates_2.png)
    4. Save your changes and activate the decision matrix.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Make sure that you map the table’s output variables to the resources from the expression set version. See [Variable Mapping in Lookup Tables](https://help.salesforce.com/s/articleView?id=ind.bre_resource_mapping_in_lookup_tables.htm&type=5&language=en_US).

After you create the decision matrices, reference them from the Loan Offer Rate expression set. The ExpressionSetAction expression set action in the DigitalLendingIndiaGetIntakeProposalsBRE integration procedure calls this expression set to determine the offer rates for a loan. The DigitalLendingIndiaGetIntakeProposalsBRE integration procedure is referenced in the DigitalLendingIndiaViewOffers Omniscript.

The DigitalLendingIndiaExtractIntakeRecords action in the DigitalLendingIndiaGetIntakeProposalsBRE integration procedure prepares the input data for the expression set.

#### See Also

- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Create Standard Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.create_standard_decision_matrices_0.htm&type=5&language=en_US)
- [Build Your Expression Set From a Template](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set_using_templates.htm&type=5&language=en_US)